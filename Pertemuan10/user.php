<?php
require_once "Database.php";

class User
{
    private $db;

    public function __construct()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        $database = new Database();
        $this->db = $database->koneksi;
    }

    public function login($username, $password)
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $data = $stmt->get_result()->fetch_assoc();

        if ($data && password_verify($password, $data['password'])) {
            session_regenerate_id(true);
            $_SESSION['login']    = true;
            $_SESSION['username'] = $data['username'];
            $_SESSION['level']    = (int) $data['level'];
            return true;
        }
        return false;
    }

    public function sudahLogin()
    {
        return isset($_SESSION['login']);
    }

    // level 0 ke halaman A, level 1 ke halaman B
    public function arahkan()
    {
        $tujuan = $_SESSION['level'] === 0 ? "halaman_a.php" : "halaman_b.php";
        header("Location: $tujuan");
        exit;
    }

    public function cekAkses($level)
    {
        if (!$this->sudahLogin()) {
            header("Location: index.php");
            exit;
        }
        if ($_SESSION['level'] !== $level) {
            $this->arahkan();
        }
    }

    public function logout()
    {
        $_SESSION = [];
        session_destroy();
        header("Location: index.php");
        exit;
    }
}