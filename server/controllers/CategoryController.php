<?php

require_once __DIR__ . "/../models/CategoryModel.php";

class CategoryController
{
    private $categoryModel;

    public function __construct()
    {
        $this->categoryModel = new CategoryModel();
    }

    // ==========================
    // GET ALL CATEGORIES
    // ==========================

    public function getCategories()
    {
        if (!isset($_SESSION["user"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Unauthorized."
            ]);
            return;
        }

        $user_id = $_SESSION["user"]["id"];

        $categories = $this->categoryModel->getAll($user_id);

        echo json_encode([
            "success" => true,
            "data" => $categories
        ]);
    }

    // ==========================
    // GET CATEGORY BY ID
    // ==========================

    public function getCategory($id)
    {
        if (!isset($_SESSION["user"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Unauthorized."
            ]);
            return;
        }

        $user_id = $_SESSION["user"]["id"];

        $category = $this->categoryModel->getById($id, $user_id);

        if (!$category) {
            http_response_code(404);

            echo json_encode([
                "success" => false,
                "message" => "Category not found."
            ]);
            return;
        }

        echo json_encode([
            "success" => true,
            "data" => $category
        ]);
    }

    // ==========================
    // CREATE CATEGORY
    // ==========================

    public function createCategory()
    {
        if (!isset($_SESSION["user"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Unauthorized."
            ]);
            return;
        }

        $data = json_decode(file_get_contents("php://input"), true);

        $category_name = trim($data["category_name"] ?? "");
        $description = trim($data["description"] ?? "");

        if ($category_name === "") {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Category name is required."
            ]);
            return;
        }

        $user_id = $_SESSION["user"]["id"];

        $success = $this->categoryModel->create(
            $category_name,
            $description,
            $user_id
        );

        echo json_encode([
            "success" => $success,
            "message" => $success
                ? "Category created successfully."
                : "Failed to create category."
        ]);
    }

    // ==========================
    // UPDATE CATEGORY
    // ==========================

    public function updateCategory()
    {
        if (!isset($_SESSION["user"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Unauthorized."
            ]);
            return;
        }

        $data = json_decode(file_get_contents("php://input"), true);

        $id = intval($data["id"] ?? 0);
        $category_name = trim($data["category_name"] ?? "");
        $description = trim($data["description"] ?? "");

        if ($id <= 0 || $category_name === "") {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Invalid category data."
            ]);
            return;
        }

        $user_id = $_SESSION["user"]["id"];

        $success = $this->categoryModel->update(
            $id,
            $category_name,
            $description,
            $user_id
        );

        echo json_encode([
            "success" => $success,
            "message" => $success
                ? "Category updated successfully."
                : "Failed to update category."
        ]);
    }

    // ==========================
    // DELETE CATEGORY
    // ==========================

    public function deleteCategory()
    {
        if (!isset($_SESSION["user"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Unauthorized."
            ]);
            return;
        }

        $data = json_decode(file_get_contents("php://input"), true);

        $id = intval($data["id"] ?? 0);

        if ($id <= 0) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Invalid category ID."
            ]);
            return;
        }

        $user_id = $_SESSION["user"]["id"];

        $success = $this->categoryModel->delete(
            $id,
            $user_id
        );

        echo json_encode([
            "success" => $success,
            "message" => $success
                ? "Category deleted successfully."
                : "Failed to delete category."
        ]);
    }
}