<?php
require_once "User.php";
$user = new User();
$user->cekAkses(0);
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Halaman A</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="kotak">
        <div class="ikon">😎</div>
        <h2>Hai, <?= htmlspecialchars($_SESSION['username']) ?>!</h2>
        <p>Kamu ada di <b>Halaman A</b>, khusus admin.</p>
        <a class="tombol" href="logout.php">Logout</a>
    </div>
</body>
</html>