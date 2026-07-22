<?php

require_once __DIR__ . "/../config/Database.php";

class ActivityLogModel
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }

    // ==========================================
    // Save Activity
    // ==========================================
    public function log($userId, $action, $description)
    {
        $sql = "INSERT INTO activity_logs
                (user_id, action, description)
                VALUES
                (:user_id, :action, :description)";

        $stmt = $this->conn->prepare($sql);

        return $stmt->execute([
            ":user_id" => $userId,
            ":action" => $action,
            ":description" => $description
        ]);
    }

    // ==========================================
    // Get Recent Activities
    // ==========================================
    public function getRecent($limit = 5)
    {
        $sql = "SELECT
                    activity_logs.*,
                    users.fullname
                FROM activity_logs
                INNER JOIN users
                    ON users.id = activity_logs.user_id
                ORDER BY activity_logs.created_at DESC
                LIMIT :limit";

        $stmt = $this->conn->prepare($sql);

        $stmt->bindValue(":limit", (int)$limit, PDO::PARAM_INT);

        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}