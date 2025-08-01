<?php
header('Content-Type: application/json');

require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/functions.php';

$response = [
    'success' => false,
    'errors' => []
];

// Validate inputs
$fullName = clean_input($_POST['fullName'] ?? '');
$email = clean_input($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';
$terms = isset($_POST['terms']);

// Validation checks
if (empty($fullName)) {
    $response['errors'][] = 'Full name is required';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $response['errors'][] = 'Invalid email format';
}

if (strlen($password) < 8) {
    $response['errors'][] = 'Password must be at least 8 characters';
}

if (!preg_match('/[0-9]/', $password)) {
    $response['errors'][] = 'Password must contain at least one number';
}

if (!preg_match('/[^A-Za-z0-9]/', $password)) {
    $response['errors'][] = 'Password must contain at least one special character';
}

if ($password !== $confirmPassword) {
    $response['errors'][] = 'Passwords do not match';
}

if (!$terms) {
    $response['errors'][] = 'You must accept the terms and conditions';
}

// If no errors, proceed with registration
if (empty($response['errors'])) {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME,
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]
        );

        // Check if email exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        
        if ($stmt->rowCount() > 0) {
            $response['errors'][] = 'Email already registered';
        } else {
            // Hash password
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
            
            // Insert new user
            $stmt = $pdo->prepare(
                "INSERT INTO users (full_name, email, password, created_at) 
                 VALUES (?, ?, ?, NOW())"
            );
            $stmt->execute([$fullName, $email, $hashedPassword]);
            
            $response['success'] = true;
        }
    } catch (PDOException $e) {
        $response['errors'][] = 'Registration failed. Please try again.';
        // Log error for debugging: error_log($e->getMessage());
    }
}

echo json_encode($response);