<?php

require_once __DIR__ . '/../models/UserModel.php';
require_once __DIR__ . '/../helpers/Response.php';


class AuthController
{

    private $userModel;



    public function __construct()
    {

        $this->userModel = new UserModel();

    }







    // ==========================================
    // LOGIN
    // ==========================================

    public function login($username, $password)
    {


        if (empty($username) || empty($password))
        {

            Response::error(
                "Username and Password are required."
            );

        }




        $user = $this->userModel->login($username);




        if (!$user)
        {

            Response::error(
                "Invalid Username or Password."
            );

        }




        if (!password_verify($password, $user['password']))
        {

            Response::error(
                "Invalid Username or Password."
            );

        }







        // ==========================================
        // START SESSION
        // ==========================================

        if (session_status() === PHP_SESSION_NONE)
        {

            session_start();

        }







        // Remove Password Before Saving

        unset($user['password']);







        // ==========================================
        // STORE USER SESSION
        // ==========================================

        $_SESSION["user"] = [

            "id"        => $user["id"],
            "fullname"  => $user["fullname"],
            "username"  => $user["username"],
            "email"     => $user["email"],
            "role"      => $user["role"]

        ];



        // For easier access in other controllers

        $_SESSION["user_id"] = $user["id"];








        Response::success(

            "Login Successful.",

            $_SESSION["user"]

        );

    }








    // ==========================================
    // REGISTER
    // ==========================================

    public function register(
        $fullname,
        $username,
        $email,
        $password
    )
    {


        if (
            empty($fullname) ||
            empty($username) ||
            empty($email) ||
            empty($password)
        )
        {

            Response::error(
                "Please fill in all fields."
            );

        }







        if ($this->userModel->usernameExists($username))
        {

            Response::error(
                "Username already exists."
            );

        }







        if ($this->userModel->emailExists($email))
        {

            Response::error(
                "Email already exists."
            );

        }







        $hashedPassword = password_hash(

            $password,

            PASSWORD_DEFAULT

        );








        $result = $this->userModel->register(

            $fullname,

            $username,

            $email,

            $hashedPassword

        );








        if ($result)
        {

            Response::success(
                "Registration Successful."
            );

        }







        Response::error(
            "Registration Failed."
        );

    }


}