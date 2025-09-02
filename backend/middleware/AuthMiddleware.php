<?php
// AuthMiddleware.php
require_once __DIR__ . '/../vendor/autoload.php';
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthMiddleware {
    public static function requireLogin() {
        session_start();
        if (!isset($_SESSION['user'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Authentication required']);
            exit;
        }
    }

    public static function requireRole($role) {
        self::requireLogin();
        if ($_SESSION['user']['role'] !== $role) {
            http_response_code(403);
            echo json_encode(['success' => false, 'message' => 'Forbidden: insufficient role']);
            exit;
        }
    }

    public static function requireTokenAuth() {
        $headers = getallheaders();
        $key = 'key'; // Must match AuthController
        if (isset($headers['Authorization'])) {
            if (preg_match('/Bearer\s(.*)/', $headers['Authorization'], $matches)) {
                $token = $matches[1];
                try {
                    $decoded = JWT::decode($token, new Key($key, 'HS256'));
                    // Optionally, set user info globally or in $_SESSION
                    return $decoded;
                } catch (Exception $e) {
                    http_response_code(401);
                    echo json_encode(['success' => false, 'message' => 'Invalid token']);
                    exit;
                }
            }
        }
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'No token provided']);
        exit;
    }

    public static function decodeTokenFromHeader($authHeader) {
        $key = 'key'; // Must match AuthController
        if (preg_match('/Bearer\s(.*)/', $authHeader, $matches)) {
            $token = $matches[1];
            try {
                $decoded = JWT::decode($token, new Key($key, 'HS256'));
                return $decoded;
            } catch (Exception $e) {
                return null;
            }
        }
        return null;
    }
} 