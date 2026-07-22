<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    echo "OPTIONS OK";
    exit();
}

echo json_encode([
    "method" => $_SERVER["REQUEST_METHOD"],
    "success" => true
]);