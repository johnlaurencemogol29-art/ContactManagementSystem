<?php

$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5175"
];

if (
    isset($_SERVER['HTTP_ORIGIN']) &&
    in_array($_SERVER['HTTP_ORIGIN'], $allowedOrigins)
) {
    header("Access-Control-Allow-Origin: " . $_SERVER['HTTP_ORIGIN']);
}

header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

require_once "../config/database.php";

// Create PDO connection
$database = new Database();
$conn = $database->connect();

// Read JSON data
$data = json_decode(file_get_contents("php://input"), true);

$email = trim($data["email"] ?? "");
$newPassword = trim($data["newPassword"] ?? "");

if (empty($email) || empty($newPassword)) {

    echo json_encode([
        "success" => false,
        "message" => "Email and new password are required."
    ]);

    exit();
}

try {

    // Check if email exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = :email");
    $stmt->bindParam(":email", $email);
    $stmt->execute();

    if ($stmt->rowCount() == 0) {

        echo json_encode([
            "success" => false,
            "message" => "Email not found."
        ]);

        exit();
    }

    // Hash the new password
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

    // Update password
    $update = $conn->prepare("
        UPDATE users
        SET password = :password
        WHERE email = :email
    ");

    $update->bindParam(":password", $hashedPassword);
    $update->bindParam(":email", $email);

    if ($update->execute()) {

        echo json_encode([
            "success" => true,
            "message" => "Password updated successfully."
        ]);

    } else {

        echo json_encode([
            "success" => false,
            "message" => "Failed to update password."
        ]);

    }

} catch (PDOException $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}