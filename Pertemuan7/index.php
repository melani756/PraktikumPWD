<?php
require_once "Kucing.php";
require_once "Anjing.php";

$kucing = new Kucing();
$kucing->setNama("kimjongpus");
$kucing->setUmur(1);

$anjing = new Anjing();
$anjing->setNama("helly");
$anjing->setUmur(2);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Data Hewan</title>
</head>
<body>

    <h2>Data Hewan</h2>

    <h3>Hewan 1</h3>
    Nama: <?php echo $kucing->getNama(); ?><br>
    Umur: <?php echo $kucing->getUmur(); ?> tahun<br>
    Jenis: Kucing<br>
    Suara: <?php echo $kucing->getSuara(); ?><br>

    <h3>Hewan 2</h3>
    Nama: <?php echo $anjing->getNama(); ?><br>
    Umur: <?php echo $anjing->getUmur(); ?> tahun<br>
    Jenis: Anjing<br>
    Suara: <?php echo $anjing->getSuara(); ?>

</body>
</html>