<?php
$DB_Host = "127.0.0.1";
$DB_NAME = "gamestore";
$DB_User = "root";
$DB_Password = "";

$dsn = "mysql:host=$DB_Host;dbname=$DB_NAME;charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
];
#ATTR_ERRMODE 
try {
    $pdo = new PDO($dsn, $DB_User, $DB_Password, $options);
} catch (PDOException $e) {
    echo "<p>Databases connection failed: " . $e->getMessage() . "</p>";
    exit; 
}
?>
    #to call a method :: for static method , while method in object level ->