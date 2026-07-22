<?php


// ==========================
// START SESSION
// ==========================

session_start();




// ==========================
// CORS CONFIGURATION
// ==========================

if (isset($_SERVER["HTTP_ORIGIN"])) {


    $origin = $_SERVER["HTTP_ORIGIN"];


    // Allow localhost with any port
    if (preg_match('/^http:\/\/localhost(:\d+)?$/', $origin)) {


        header(
            "Access-Control-Allow-Origin: " . $origin
        );


    }

}



header(
    "Access-Control-Allow-Credentials: true"
);



header(
    "Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With"
);



header(
    "Access-Control-Allow-Methods: POST, OPTIONS"
);



header(
    "Content-Type: application/json"
);







// ==========================
// HANDLE PREFLIGHT REQUEST
// ==========================

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {


    http_response_code(200);

    exit();

}







// ==========================
// IMPORT CLASSES
// ==========================

require_once __DIR__ . "/../helpers/Response.php";

require_once __DIR__ . "/../controllers/AuthController.php";







// ==========================
// ONLY ALLOW POST REQUEST
// ==========================

if ($_SERVER["REQUEST_METHOD"] !== "POST") {


    Response::error(

        "Method Not Allowed",

        405

    );


}







// ==========================
// GET JSON DATA
// ==========================

$data = json_decode(

    file_get_contents("php://input"),

    true

);





$username = trim(

    $data["username"] ?? ""

);



$password = trim(

    $data["password"] ?? ""

);







// ==========================
// VALIDATION
// ==========================

if (

    empty($username) ||

    empty($password)

) {


    Response::error(

        "Username and password are required.",

        400

    );


}







// ==========================
// LOGIN PROCESS
// ==========================

$auth = new AuthController();


$auth->login(

    $username,

    $password

);

?>