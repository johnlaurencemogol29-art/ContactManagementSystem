<?php

require_once __DIR__ . "/../config/Database.php";

class DashboardModel
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }

    public function getStatistics($user_id)
    {
        $stats = [];

        // ==========================================
        // Total Users (All Registered Users)
        // ==========================================
        $stmt = $this->conn->prepare("
            SELECT COUNT(*) AS totalUsers
            FROM users
        ");
        $stmt->execute();

        $stats["totalUsers"] = (int) $stmt->fetch(PDO::FETCH_ASSOC)["totalUsers"];

        // ==========================================
        // My Total Contacts
        // ==========================================
        $stmt = $this->conn->prepare("
            SELECT COUNT(*) AS totalContacts
            FROM contacts
            WHERE user_id = ?
        ");

        $stmt->execute([$user_id]);

        $stats["totalContacts"] = (int) $stmt->fetch(PDO::FETCH_ASSOC)["totalContacts"];

        // ==========================================
        // My Total Categories
        // ==========================================
        $stmt = $this->conn->prepare("
            SELECT COUNT(*) AS totalCategories
            FROM categories
            WHERE user_id = ?
        ");

        $stmt->execute([$user_id]);

        $stats["totalCategories"] = (int) $stmt->fetch(PDO::FETCH_ASSOC)["totalCategories"];

        // ==========================================
        // My Recent Contacts
        // ==========================================
        $stmt = $this->conn->prepare("
            SELECT
                id,
                CONCAT(first_name,' ',last_name) AS fullname,
                phone,
                email,
                created_at
            FROM contacts
            WHERE user_id = ?
            ORDER BY created_at DESC
            LIMIT 5
        ");

        $stmt->execute([$user_id]);

        $stats["recentContacts"] = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return $stats;
    }
}