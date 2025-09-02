<?php
// User.php
require_once __DIR__ . '/../config/database.php';

class User {
    public static function findByUsername($username) {
        $conn = getDbConnection();
        $stmt = $conn->prepare('SELECT id, username, password, role FROM users WHERE username = ? LIMIT 1');
        $stmt->bind_param('s', $username);
        $stmt->execute();
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        $stmt->close();
        $conn->close();
        return $user ?: null;
    }
} 