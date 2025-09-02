<?php
// 🔒 Allow requests from both local dev and production frontend


header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ✅ Parse URI and Method
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// ✅ Auto-detect basePath regardless of local/prod
$scriptName = dirname($_SERVER['SCRIPT_NAME']);
$basePath = rtrim($scriptName, '/');

// ✅ Strip base path from URI
$route = ($basePath && strpos($uri, $basePath) === 0)
    ? substr($uri, strlen($basePath))
    : $uri;
$route = ltrim($route, '/');

// ✅ Controllers
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/QuestionPaperController.php';
require_once __DIR__ . '/../controllers/StudentController.php';
require_once __DIR__ . '/../controllers/PDFController.php';

$authController = new AuthController();
$questionPaperController = new QuestionPaperController();
$studentController = new StudentController();
$pdfController = new PDFController();

// ✅ Route Matching
switch (true) {
    // Auth
    case $route === 'api/teacher-login' && $method === 'POST':
        $authController->handleTeacherLogin();
        break;
    case $route === 'login' && $method === 'POST':
        $authController->login();
        break;
    case $route === 'logout' && $method === 'POST':
        $authController->logout();
        break;
    case $route === 'profile' && $method === 'GET':
        $authController->getProfile();
        break;

    // Question Paper
    case $route === 'upload-paper' && $method === 'POST':
        $questionPaperController->upload();
        break;

    // Students
    case $route === 'students' && $method === 'POST':
        $studentController->create();
        break;
    case $route === 'students' && $method === 'GET':
        $studentController->viewAll();
        break;
    case preg_match('/^students\/(\d+)$/', $route, $m) && $method === 'PUT':
        $studentController->update((int)$m[1]);
        break;
    case preg_match('/^students\/(\d+)$/', $route, $m) && $method === 'DELETE':
        $studentController->delete((int)$m[1]);
        break;
    case $route === 'students/upload-csv' && $method === 'POST':
        $studentController->uploadCSV();
        break;

    // PDF
    case $route === 'students/pdf' && $method === 'GET':
        $pdfController->generateStudentList();
        break;
    case $route === 'students/download-all-papers' && $method === 'GET':
        $pdfController->downloadAllPersonalizedPapers();
        break;

    // Fallback
    default:
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Endpoint not found']);
        break;
}
