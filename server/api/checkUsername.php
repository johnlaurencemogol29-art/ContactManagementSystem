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
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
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

$data = json_decode(file_get_contents("php://input"), true);

$username = trim($data["username"] ?? "");

if (empty($username)) {

    echo json_encode([
        "success" => false,
        "message" => "Please enter your username first."
    ]);

    exit();
}

try {

    $stmt = $conn->prepare("SELECT id FROM users WHERE username = :username");

    $stmt->bindParam(":username", $username);

    $stmt->execute();

    if ($stmt->rowCount() > 0) {

        echo json_encode([
            "success" => true,
            "message" => "Username found."
        ]);

    } else {

        echo json_encode([
            "success" => false,
            "message" => "Username does not exist."
        ]);

    }

} catch (PDOException $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}