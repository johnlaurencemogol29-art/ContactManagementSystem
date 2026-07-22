<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

// Handle CORS preflight request
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

require_once __DIR__ . "/../controllers/AuthController.php";
require_once __DIR__ . "/../helpers/Response.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    Response::error("Method Not Allowed", 405);
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    Response::error("Invalid JSON data.", 400);
}

$fullname = trim($data["fullname"] ?? "");
$username = trim($data["username"] ?? "");
$email    = trim($data["email"] ?? "");
$password = trim($data["password"] ?? "");

$auth = new AuthController();

$auth->register(
    $fullname,
    $username,
    $email,
    $password
);