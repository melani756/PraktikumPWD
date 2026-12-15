<?php
require_once "User.php";

$user  = new User();
$error = "";

if ($user->sudahLogin()) {
    $user->arahkan();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($user->login($_POST['username'], $_POST['password'])) {
        $user->arahkan();
    }
    $error = "Ups, username atau password salah 😅";
}
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="kotak">
        <div class="ikon">👋</div>
        <h2>Halo, masuk dulu yuk!</h2>
        <p class="error"><?= $error ?></p>
        <form method="post">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Masuk</button>
        </form>
    </div>
</body>
</html>