<?php

require_once __DIR__ . '/../config/database.php';

class ContactModel
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }

    // ==========================
    // GET ALL CONTACTS
    // ==========================
    public function getAll($user_id)
    {
        $stmt = $this->conn->prepare("
            SELECT
                c.id,
                c.first_name,
                c.last_name,
                CONCAT(c.first_name, ' ', c.last_name) AS fullname,
                c.email,
                c.phone,
                c.address,
                c.category_id,
                c.user_id,
                cat.category_name
            FROM contacts c
            LEFT JOIN categories cat
                ON c.category_id = cat.id
            WHERE c.user_id = ?
            ORDER BY c.id DESC
        ");

        $stmt->execute([$user_id]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // ==========================
    // GET SINGLE CONTACT
    // ==========================
    public function getById($id, $user_id)
    {
        $stmt = $this->conn->prepare("
            SELECT
                c.id,
                c.first_name,
                c.last_name,
                CONCAT(c.first_name, ' ', c.last_name) AS fullname,
                c.email,
                c.phone,
                c.address,
                c.category_id,
                c.user_id,
                cat.category_name
            FROM contacts c
            LEFT JOIN categories cat
                ON c.category_id = cat.id
            WHERE c.id = ?
              AND c.user_id = ?
            LIMIT 1
        ");

        $stmt->execute([
            $id,
            $user_id
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // ==========================
    // ADD CONTACT
    // ==========================
    public function addContact(
        $first_name,
        $last_name,
        $email,
        $phone,
        $address,
        $category_id,
        $user_id
    )
    {
        $stmt = $this->conn->prepare("
            INSERT INTO contacts
            (
                user_id,
                category_id,
                first_name,
                last_name,
                phone,
                email,
                address
            )
            VALUES
            (
                ?, ?, ?, ?, ?, ?, ?
            )
        ");

        return $stmt->execute([
            $user_id,
            $category_id,
            $first_name,
            $last_name,
            $phone,
            $email,
            $address
        ]);
    }

    // ==========================
    // UPDATE CONTACT
    // ==========================
    public function updateContact(
        $id,
        $first_name,
        $last_name,
        $email,
        $phone,
        $address,
        $category_id,
        $user_id
    )
    {
        $stmt = $this->conn->prepare("
            UPDATE contacts
            SET
                first_name = ?,
                last_name = ?,
                email = ?,
                phone = ?,
                address = ?,
                category_id = ?
            WHERE id = ?
              AND user_id = ?
        ");

        return $stmt->execute([
            $first_name,
            $last_name,
            $email,
            $phone,
            $address,
            $category_id,
            $id,
            $user_id
        ]);
    }

    // ==========================
    // DELETE CONTACT
    // ==========================
    public function deleteContact($id, $user_id)
    {
        $stmt = $this->conn->prepare("
            DELETE FROM contacts
            WHERE id = ?
              AND user_id = ?
        ");

        return $stmt->execute([
            $id,
            $user_id
        ]);
    }
}