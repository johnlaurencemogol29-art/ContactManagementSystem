<?php

// ========================================
// ADMIN SEEDER
// Creates the default administrator account
// Run ONCE then delete this file.
// ========================================

// ---------- DATABASE CONFIG ----------

$host = "localhost";
$dbname = "contact_management_system";
$username = "root";
$password = "";

try
{
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8",
        $username,
        $password
    );

    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );
}
catch(PDOException $e)
{
    die("Database Connection Failed: " . $e->getMessage());
}

// ---------- CHECK IF ADMIN EXISTS ----------

$check = $pdo->prepare(
    "SELECT id FROM users WHERE username = ?"
);

$check->execute([
    "admin"
]);

if($check->fetch())
{
    exit("Admin account already exists.");
}

// ---------- CREATE ADMIN ----------

$fullname = "System Administrator";
$username = "admin";
$email = "admin@gmail.com";

$hashedPassword = password_hash(
    "admin123",
    PASSWORD_DEFAULT
);

$role = "Admin";
$status = "Active";

// ---------- INSERT ADMIN ----------

$insert = $pdo->prepare(

    "INSERT INTO users
    (
        fullname,
        username,
        email,
        password,
        role,
        status
    )

    VALUES
    (
        ?,
        ?,
        ?,
        ?,
        ?,
        ?
    )"

);

if(

    $insert->execute([

        $fullname,
        $username,
        $email,
        $hashedPassword,
        $role,
        $status

    ])

)

{

    echo "<h2 style='color:green'>Admin account created successfully.</h2>";

    echo "<hr>";

    echo "<b>Username:</b> admin <br>";
    echo "<b>Password:</b> admin123 <br>";
    echo "<b>Role:</b> Admin <br>";

}
else
{

    echo "<h2 style='color:red'>Failed to create admin account.</h2>";

}