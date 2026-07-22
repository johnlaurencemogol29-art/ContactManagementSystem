<?php

// ==========================
// CORS CONFIGURATION
// ==========================

if (isset($_SERVER["HTTP_ORIGIN"])) {

    $origin = $_SERVER["HTTP_ORIGIN"];

    // Allow any localhost port (5173, 5174, 5175, ...)
    if (preg_match('/^http:\/\/localhost:\d+$/', $origin)) {
        header("Access-Control-Allow-Origin: " . $origin);
    }
}

header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json");

// ==========================
// HANDLE OPTIONS REQUEST
// ==========================

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

// ==========================
// IMPORT CONTROLLER
// ==========================

require_once __DIR__ . "/../controllers/ContactController.php";

// ==========================
// GET ALL CONTACTS
// ==========================

$controller = new ContactController();
$controller->getContacts();