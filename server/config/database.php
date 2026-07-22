<?php

class Database
{
    private $host = "localhost";
    private $dbname = "contact_management_system";
    private $username = "root";
    private $password = "";

    private $connection;

    public function connect()
    {
        $this->connection = null;

        try {

            $this->connection = new PDO(
                "mysql:host={$this->host};dbname={$this->dbname};charset=utf8",
                $this->username,
                $this->password
            );

            $this->connection->setAttribute(
                PDO::ATTR_ERRMODE,
                PDO::ERRMODE_EXCEPTION
            );

        } catch(PDOException $e){

            die("Database Connection Failed : " . $e->getMessage());

        }

        return $this->connection;
    }
}