<?php

require_once __DIR__ . '/../config/database.php';

class UserModel
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }

    public function getConnection()
    {
        return $this->conn;
    }

    // ==========================
    // LOGIN
    // ==========================

    public function login($username)
    {
        $query = "SELECT * FROM users WHERE username = ?";

        $stmt = $this->conn->prepare($query);

        $stmt->execute([$username]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // ==========================
    // CHECK USERNAME
    // ==========================

    public function usernameExists($username)
    {
        $stmt = $this->conn->prepare(
            "SELECT id FROM users WHERE username = ?"
        );

        $stmt->execute([$username]);

        return $stmt->fetch() ? true : false;
    }

    // ==========================
    // CHECK EMAIL
    // ==========================

    public function emailExists($email)
    {
        $stmt = $this->conn->prepare(
            "SELECT id FROM users WHERE email = ?"
        );

        $stmt->execute([$email]);

        return $stmt->fetch() ? true : false;
    }

    // ==========================
    // REGISTER
    // ==========================

    public function register($fullname, $username, $email, $password)
    {
        $stmt = $this->conn->prepare(
            "INSERT INTO users
            (fullname, username, email, password, role, status)
            VALUES (?, ?, ?, ?, 'Admin', 'Active')"
        );

        return $stmt->execute([
            $fullname,
            $username,
            $email,
            $password
        ]);
    }
}