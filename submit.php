<?php

require_once "index.php";

$name = trim($_POST["name"] ?? '');
$email = trim($_POST["email"] ?? '');
$message = trim($_POST["message"] ?? '');

$errors = [];

if($name == '') {
    $errors[] = 'Name is required';
}
if($email == '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Valid email is required';
}

if(!empty($errors)) {
    foreach($errors as $err) {
        echo $err . "\n";
    }
    exit;
}

try {
    $stmt = $pdo->prepare('INSERT INTO user(name, email, message) VALUES(:name, :email, :message)');

    $stmt->execute([
        ':name' => $name,
        ':email'=> $email,
        ':message'=> $message
    ]);

    echo "Success! Data saved.";

} catch(PDOException $e) {
    echo "Database Error: " . $e->getMessage();
}

?>