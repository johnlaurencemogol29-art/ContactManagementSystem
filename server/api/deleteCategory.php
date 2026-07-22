<?php

// ==========================================
// SESSION CONFIGURATION
// ==========================================

session_set_cookie_params([
    "lifetime" => 0,
    "path" => "/",
    "domain" => "localhost",
    "secure" => false,
    "httponly" => true,
    "samesite" => "Lax"
]);

session_start();

// ==========================================
// CORS CONFIGURATION
// ==========================================

$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
];

if (
    isset($_SERVER["HTTP_ORIGIN"]) &&
    in_array($_SERVER["HTTP_ORIGIN"], $allowedOrigins)
) {
    header("Access-Control-Allow-Origin: " . $_SERVER["HTTP_ORIGIN"]);
}

header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization, Accept");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Content-Type: application/json");

// ==========================================
// HANDLE PREFLIGHT REQUEST
// ==========================================

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

// ==========================================
// CHECK REQUEST METHOD
// ==========================================

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {

    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method Not Allowed"
    ]);

    exit();
}

// ==========================================
// LOAD CONTROLLER
// ==========================================

require_once __DIR__ . "/../controllers/CategoryController.php";

// ==========================================
// DELETE CATEGORY
// ==========================================

$controller = new CategoryController();
$controller->deleteCategory();