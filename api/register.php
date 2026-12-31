<?php

require __DIR__ . "/session.php";
require __DIR__ . "/connection.php";

$email = trim($_POST["email"] ?? "");
$password = $_POST["password"] ?? "";
$hash = password_hash($password, PASSWORD_DEFAULT);

$statement = db()->prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)");
$statement->execute([$email, $hash]);

echo json_encode(["ok" => true]);