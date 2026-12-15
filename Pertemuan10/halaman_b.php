<?php
require_once "User.php";
$user = new User();
$user->cekAkses(1);
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Halaman B</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="kotak">
        <div class="ikon">🎉</div>
        <h2>Hai, <?= htmlspecialchars($_SESSION['username']) ?>!</h2>
        <p>Kamu ada di <b>Halaman B</b>, khusus user.</p>
        <a class="tombol" href="logout.php">Logout</a>
    </div>
</body>
</html>