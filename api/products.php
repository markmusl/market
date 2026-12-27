<?php

require __DIR__ ."/connection.php";

$result = db()->query("SELECT * FROM products"); // ТАБЛИЦА
$products = $result->fetchAll(PDO::FETCH_ASSOC);

header("Content-Type: application/json; charset=utf-8");
echo json_encode($products);