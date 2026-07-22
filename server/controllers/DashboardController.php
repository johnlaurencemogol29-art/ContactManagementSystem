<?php

require_once __DIR__ . "/../models/DashboardModel.php";
require_once __DIR__ . "/../helpers/Response.php";

class DashboardController
{
    private $dashboardModel;

    public function __construct()
    {
        $this->dashboardModel = new DashboardModel();
    }

    public function getStatistics()
    {
        try {

            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }

            $user_id = $_SESSION["user_id"] ?? null;

            if (!$user_id) {
                Response::error("User not logged in.");
                return;
            }

            $data = $this->dashboardModel->getStatistics($user_id);

            Response::success(
                "Dashboard statistics retrieved successfully.",
                $data
            );

        } catch (Exception $e) {

            Response::error(
                "Failed to retrieve dashboard statistics."
            );

        }
    }
}