<?php
// index.php

header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$uri = $_SERVER['REQUEST_URI'];
if (strpos($uri, '/api/teacher-login') !== false || strpos($uri, '/login') !== false || strpos($uri, '/logout') !== false || strpos($uri, '/profile') !== false) {
    require_once __DIR__ . '/routes/web.php';
} else {
    require_once __DIR__ . '/routes/api_routes.php'; // fallback or generic routes
}
