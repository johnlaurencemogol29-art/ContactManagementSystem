<?php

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

    header(
        "Access-Control-Allow-Origin: " . $_SERVER["HTTP_ORIGIN"]
    );

}



header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Content-Type: application/json");




// ==========================================
// HANDLE OPTIONS
// ==========================================

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {

    http_response_code(200);

    exit();

}




// ==========================================
// ONLY DELETE
// ==========================================

if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {


    echo json_encode([

        "success" => false,

        "message" => "DELETE request required."

    ]);


    exit();

}




// ==========================================
// DATABASE
// ==========================================

require_once __DIR__ . "/../config/database.php";




// ==========================================
// GET ID FROM URL
// ==========================================

if (!isset($_GET["id"]) || empty($_GET["id"])) {


    echo json_encode([

        "success" => false,

        "message" => "Contact ID required."

    ]);


    exit();

}




$id = (int) $_GET["id"];





// ==========================================
// CONNECT DATABASE
// ==========================================

$database = new Database();

$conn = $database->connect();





// ==========================================
// DELETE CONTACT
// ==========================================

$stmt = $conn->prepare("

    DELETE FROM contacts

    WHERE id = ?

");



$result = $stmt->execute([

    $id

]);





// ==========================================
// RESPONSE
// ==========================================

if ($result) {


    if ($stmt->rowCount() > 0) {


        echo json_encode([

            "success" => true,

            "message" => "Contact deleted successfully."

        ]);


    }

    else {


        echo json_encode([

            "success" => false,

            "message" => "Contact not found."

        ]);


    }


}

else {


    echo json_encode([

        "success" => false,

        "message" => "Delete failed."

    ]);


}


?>