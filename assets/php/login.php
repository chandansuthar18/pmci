<?php
session_start();
$conn = new mysqli('localhost', 'username', 'password', 'database_name');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Fetch user from database
    $stmt = $conn->prepare("SELECT id, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id']; // Start session
            echo "Login successful!";
        } else {
            echo "Invalid password!";
        }
    } else {
        echo "Email not found!";
    }
}
?>