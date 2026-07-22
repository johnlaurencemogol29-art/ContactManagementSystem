<?php

require_once __DIR__ . "/../config/Database.php";

class CategoryModel
{
    private $conn;


    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }


    // ==========================
    // GET ALL CATEGORIES
    // ==========================

    public function getAll($user_id)
    {
        $sql = "
            SELECT
                id,
                category_name,
                description
            FROM categories
            WHERE user_id = :user_id
            ORDER BY category_name ASC
        ";


        $stmt = $this->conn->prepare($sql);

        $stmt->bindValue(
            ":user_id",
            $user_id,
            PDO::PARAM_INT
        );


        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }



    // ==========================
    // GET CATEGORY BY ID
    // ==========================

    public function getById($id, $user_id)
    {
        $sql = "
            SELECT
                id,
                category_name,
                description
            FROM categories
            WHERE id = :id
            AND user_id = :user_id
        ";


        $stmt = $this->conn->prepare($sql);


        $stmt->bindValue(
            ":id",
            $id,
            PDO::PARAM_INT
        );


        $stmt->bindValue(
            ":user_id",
            $user_id,
            PDO::PARAM_INT
        );


        $stmt->execute();


        return $stmt->fetch(PDO::FETCH_ASSOC);
    }



    // ==========================
    // ADD CATEGORY
    // ==========================

    public function create(
        $category_name,
        $description,
        $user_id
    )
    {

        $sql = "
            INSERT INTO categories
            (
                user_id,
                category_name,
                description
            )
            VALUES
            (
                :user_id,
                :category_name,
                :description
            )
        ";


        $stmt = $this->conn->prepare($sql);


        $stmt->bindValue(
            ":user_id",
            $user_id,
            PDO::PARAM_INT
        );


        $stmt->bindValue(
            ":category_name",
            $category_name
        );


        $stmt->bindValue(
            ":description",
            $description
        );


        return $stmt->execute();
    }



    // ==========================
    // UPDATE CATEGORY
    // ==========================

    public function update(
        $id,
        $category_name,
        $description,
        $user_id
    )
    {

        $sql = "
            UPDATE categories
            SET
                category_name = :category_name,
                description = :description
            WHERE id = :id
            AND user_id = :user_id
        ";


        $stmt = $this->conn->prepare($sql);


        $stmt->bindValue(
            ":id",
            $id,
            PDO::PARAM_INT
        );


        $stmt->bindValue(
            ":category_name",
            $category_name
        );


        $stmt->bindValue(
            ":description",
            $description
        );


        $stmt->bindValue(
            ":user_id",
            $user_id,
            PDO::PARAM_INT
        );


        return $stmt->execute();
    }



    // ==========================
    // DELETE CATEGORY
    // ==========================

    public function delete(
        $id,
        $user_id
    )
    {

        $sql = "
            DELETE FROM categories
            WHERE id = :id
            AND user_id = :user_id
        ";


        $stmt = $this->conn->prepare($sql);


        $stmt->bindValue(
            ":id",
            $id,
            PDO::PARAM_INT
        );


        $stmt->bindValue(
            ":user_id",
            $user_id,
            PDO::PARAM_INT
        );


        return $stmt->execute();
    }

}