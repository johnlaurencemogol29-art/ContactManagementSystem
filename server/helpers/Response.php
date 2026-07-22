<?php

class Response
{
    public static function success($message, $data = [])
    {
        header("Content-Type: application/json");
        http_response_code(200);

        echo json_encode([
            "success" => true,
            "message" => $message,
            "data" => $data
        ]);

        exit;
    }


    public static function error($message, $code = 400)
    {
        header("Content-Type: application/json");
        http_response_code($code);

        echo json_encode([
            "success" => false,
            "message" => $message
        ]);

        exit;
    }
}