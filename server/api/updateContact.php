<?php

// ==========================
// CORS CONFIGURATION
// ==========================

$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
];


if (
    isset($_SERVER["HTTP_ORIGIN"]) &&
    in_array($_SERVER["HTTP_ORIGIN"], $allowedOrigins)
) {

    header(
        "Access-Control-Allow-Origin: " . $_SERVER["HTTP_ORIGIN"]
    );

}


header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: PUT, OPTIONS");
header("Content-Type: application/json");



// ==========================
// HANDLE OPTIONS REQUEST
// ==========================

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {

    http_response_code(200);
    exit();

}



// ==========================
// ONLY ALLOW PUT
// ==========================

if ($_SERVER["REQUEST_METHOD"] !== "PUT") {


    echo json_encode([

        "success" => false,

        "message" => "Invalid request method. PUT required."

    ]);


    exit();

}



// ==========================
// IMPORT CONTROLLER
// ==========================

require_once __DIR__ . "/../controllers/ContactController.php";




// ==========================
// READ JSON BODY
// ==========================

$json = file_get_contents("php://input");


$data = json_decode(
    $json,
    true
);



if (json_last_error() !== JSON_ERROR_NONE) {


    echo json_encode([

        "success" => false,

        "message" => "Invalid JSON data."

    ]);


    exit();

}





// ==========================
// VALIDATE ID
// ==========================

if (
    !isset($data["id"]) ||
    empty($data["id"])
) {


    echo json_encode([

        "success" => false,

        "message" => "Contact ID required."

    ]);


    exit();

}




// ==========================
// UPDATE CONTACT
// ==========================

$controller = new ContactController();



$result = $controller->updateContact(

    $data["id"],

    $data["first_name"] ?? "",

    $data["last_name"] ?? "",

    $data["email"] ?? "",

    $data["phone"] ?? "",

    $data["address"] ?? "",

    $data["category_id"] ?? null

);




// ==========================
// RESPONSE
// ==========================

if ($result) {


    echo json_encode([

        "success" => true,

        "message" => "Contact updated successfully."

    ]);


} 

else {


    echo json_encode([

        "success" => false,

        "message" => "Failed to update contact."

    ]);


}

?>