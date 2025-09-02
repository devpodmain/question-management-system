<?php
// AuthController.php
require_once __DIR__ . '/../services/AuthService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../vendor/autoload.php';
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthController {
    public function login() {
        $username = $_POST['username'] ?? '';
        $password = $_POST['password'] ?? '';
        $authService = new AuthService();
        $result = $authService->login($username, $password);
        if ($result['success']) {
            $_SESSION['user'] = $result['user'];
            echo json_encode(['success' => true, 'role' => $result['user']['role']]);
        } else {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
        }
    }

    public function logout() {
        session_destroy();
        echo json_encode(['success' => true]);
    }

    // Example protected route
    public function getProfile() {
        AuthMiddleware::requireLogin();
        echo json_encode(['user' => $_SESSION['user']]);
    }

    // API endpoint handler for teacher login
    public function handleTeacherLogin() {
        $input = json_decode(file_get_contents('php://input'), true);
        $username = trim($input['username'] ?? '');
        $password = trim($input['password'] ?? '');
        error_log('Teacher login attempt: username=' . $username . ', password=' . $password);

        $result = $this->teacherLogin($username, $password);

        header('Content-Type: application/json');
        if ($result['success']) {
            $token = $this->generateJWT($result['staff']);
            echo json_encode([
                'success' => true,
                'token' => $token,
                'staff' => $result['staff']
            ]);
        } else {
            echo json_encode($result);
        }
    }

    // Teacher login logic
    public function teacherLogin($username, $password) {
        require_once __DIR__ . '/../config/database.php';
        $conn = getDbConnection();

        // Remove dashes from input password (dob)
        $password_no_dash = str_replace('-', '', $password);

        // Fetch staff by username
        $stmt = $conn->prepare("SELECT * FROM staff WHERE society_emp_code = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($row = $result->fetch_assoc()) {
            // Remove dashes from db dob for comparison
            $db_dob_no_dash = str_replace('-', '', $row['dob']);
            if ($password_no_dash === $db_dob_no_dash) {
                // Login successful
                return [
                    'success' => true,
                    'staff' => $row
                ];
            } else {
                // Invalid dob
                return [
                    'success' => false,
                    'message' => 'Invalid credentials'
                ];
            }
        } else {
            // No such user
            return [
                'success' => false,
                'message' => 'Invalid credentials'
            ];
        }
    }

    private function generateJWT($staff) {
        $key = 'key'; // Use a strong secret key in production!
        $payload = [
            'user_id' => $staff['id'],
            'username' => $staff['society_emp_code'],
            'role' => 'teacher',
            'exp' => time() + 3600 // 1 hour expiry
        ];
        return JWT::encode($payload, $key, 'HS256');
    }
} 