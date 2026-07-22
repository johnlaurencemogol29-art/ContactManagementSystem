<?php

require_once __DIR__ . '/../models/ContactModel.php';
require_once __DIR__ . '/../helpers/Response.php';

class ContactController
{
    private $contactModel;

    public function __construct()
    {
        $this->contactModel = new ContactModel();
    }

    // ==========================
    // GET ALL CONTACTS
    // ==========================
    public function getContacts()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $user_id = $_SESSION["user_id"] ?? null;

        if (!$user_id) {
            Response::error("User not logged in.");
            return;
        }

        $contacts = $this->contactModel->getAll($user_id);

        Response::success(
            "Contacts Retrieved Successfully.",
            $contacts
        );
    }

    // ==========================
    // GET SINGLE CONTACT
    // ==========================
    public function getContact()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $user_id = $_SESSION["user_id"] ?? null;

        if (!$user_id) {
            Response::error("User not logged in.");
            return;
        }

        if (!isset($_GET["id"])) {
            Response::error("Contact ID is required.");
            return;
        }

        $id = (int) $_GET["id"];

        $contact = $this->contactModel->getById(
            $id,
            $user_id
        );

        if ($contact) {

            Response::success(
                "Contact Retrieved Successfully.",
                $contact
            );

        } else {

            Response::error("Contact not found.");

        }
    }

    // ==========================
    // ADD CONTACT
    // ==========================
    public function addContact()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $user_id = $_SESSION["user_id"] ?? null;

        if (!$user_id) {
            Response::error("User not logged in.");
            return;
        }

        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data) {
            $data = $_POST;
        }

        $first_name = trim($data["first_name"] ?? "");
        $last_name = trim($data["last_name"] ?? "");
        $email = trim($data["email"] ?? "");
        $phone = trim($data["phone"] ?? "");
        $address = trim($data["address"] ?? "");
        $category_id = $data["category_id"] ?? null;

        if ($first_name === "" || $last_name === "") {
            Response::error("First name and Last name are required.");
            return;
        }

        $result = $this->contactModel->addContact(
            $first_name,
            $last_name,
            $email,
            $phone,
            $address,
            $category_id,
            $user_id
        );

        if ($result) {

            Response::success("Contact added successfully.");

        } else {

            Response::error("Unable to save contact.");

        }
    }

    // ==========================
    // UPDATE CONTACT
    // ==========================
    public function updateContact()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $user_id = $_SESSION["user_id"] ?? null;

        if (!$user_id) {
            Response::error("User not logged in.");
            return;
        }

        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data) {
            $data = $_POST;
        }

        $id = $data["id"] ?? "";
        $first_name = trim($data["first_name"] ?? "");
        $last_name = trim($data["last_name"] ?? "");
        $email = trim($data["email"] ?? "");
        $phone = trim($data["phone"] ?? "");
        $address = trim($data["address"] ?? "");
        $category_id = $data["category_id"] ?? "";

        if (empty($id) || $first_name === "" || $last_name === "") {
            Response::error("Incomplete data.");
            return;
        }

        $result = $this->contactModel->updateContact(
            $id,
            $first_name,
            $last_name,
            $email,
            $phone,
            $address,
            $category_id,
            $user_id
        );

        if ($result) {

            Response::success("Contact updated successfully.");

        } else {

            Response::error("Unable to update contact.");

        }
    }

    // ==========================
    // DELETE CONTACT
    // ==========================
    public function deleteContact()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $user_id = $_SESSION["user_id"] ?? null;

        if (!$user_id) {
            Response::error("User not logged in.");
            return;
        }

        $id = $_GET["id"] ?? null;

        if (!$id) {
            Response::error("Contact ID is required.");
            return;
        }

        $result = $this->contactModel->deleteContact(
            $id,
            $user_id
        );

        if ($result) {

            Response::success("Contact deleted successfully.");

        } else {

            Response::error("Unable to delete contact.");

        }
    }
}