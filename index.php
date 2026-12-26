<?php 
require __DIR__ . './api/connection.php';
?>

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>market</title>
    <link rel="stylesheet" href="./css/styles.css" />

    <!-- favicon: чёрная для светлой темы, белая для тёмной -->
    <link
      rel="icon"
      type="image/png"
      sizes="32x32"
      href="./materials/branding/favicon/favicon-black-32.png?v=2"
      media="(prefers-color-scheme: light)"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="48x48"
      href="./materials/branding/favicon/favicon-black-48.png?v=2"
      media="(prefers-color-scheme: light)"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="32x32"
      href="./materials/branding/favicon/favicon-white-32.png?v=2"
      media="(prefers-color-scheme: dark)"
    />
    <link
      rel="icon"
      type="image/png"
      sizes="48x48"
      href="./materials/branding/favicon/favicon-white-48.png?v=2"
      media="(prefers-color-scheme: dark)"
    />
    <!-- иконка для домашнего экрана iPhone/iPad -->
    <link
      rel="apple-touch-icon"
      sizes="180x180"
      href="./materials/branding/favicon/apple-touch-icon.png?v=2"
    />
  </head>

  <body>
    <nav class="navbar" id="navbar"></nav>
    <main class="main" id="page"></main>
    <footer class="footer" id="footer"></footer>
    <script type="module" src="./js/main.js"></script>
  </body>
</html>
