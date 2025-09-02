<?php
require_once __DIR__ . '/config/database.php';

$conn = getDbConnection();

if ($conn) {
    echo "Database connection successful!";
    $conn->close(); // Close the connection after test
} else {
    echo "Database connection failed!";
} 