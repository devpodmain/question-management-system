<?php
// AuthService.php
require_once __DIR__ . '/../models/User.php';

class AuthService {
    public function login($username, $password) {
        // In production, fetch user from DB and verify password hash
        $user = User::findByUsername($username);
        if ($user && password_verify($password, $user['password'])) {
            return [
                'success' => true,
                'user' => [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'role' => $user['role'], // 'admin' or 'teacher'
                ]
            ];
        }
        return ['success' => false];
    }

    // Teacher login using staff table
    public function teacherLogin($username, $password) {
        require_once __DIR__ . '/../config/database.php';
        $conn = getDbConnection();
        $stmt = $conn->prepare("SELECT * FROM staff WHERE society_emp_code = ? AND dob = ?");
        $stmt->bind_param("ss", $username, $password);
        $stmt->execute();
        $result = $stmt->get_result();
        if ($row = $result->fetch_assoc()) {
            // Login successful
            return [
                'success' => true,
                'staff' => $row
            ];
        } else {
            // Login failed
            return [
                'success' => false,
                'message' => 'Invalid credentials'
            ];
        }
    }
} 