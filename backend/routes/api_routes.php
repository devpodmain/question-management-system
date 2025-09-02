<?php
// ✅ Set JSON response headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173'); // 🔄 Replace with production frontend origin
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// ✅ Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ✅ Parse route and method
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// ✅ Automatically detect the /backend prefix regardless of environment
$scriptName = dirname($_SERVER['SCRIPT_NAME']); // e.g., /backend
$basePath = rtrim($scriptName, '/');

// ✅ Remove base path prefix from URI
$route = ($basePath && strpos($uri, $basePath) === 0)
    ? substr($uri, strlen($basePath))
    : $uri;

$route = ltrim($route, '/');

// ✅ Load controllers
require_once __DIR__ . '/../controllers/QuestionPaperController.php';
require_once __DIR__ . '/../controllers/StudentController.php';
require_once __DIR__ . '/../controllers/PDFController.php';

$questionPaperController = new QuestionPaperController();
$studentController = new StudentController();
$pdfController = new PDFController();

// ✅ Routing
switch (true) {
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

    // PDF Generation
    case $route === 'students/pdf' && $method === 'GET':
        $pdfController->generateStudentList();
        break;
    case $route === 'students/download-all-papers' && $method === 'GET':
        $pdfController->downloadAllPersonalizedPapers();
        break;

    // Get info about uploaded question paper file for a given type
    case $route === 'question-paper/file-info' && $method === 'GET':
        $type = isset($_GET['type']) ? $_GET['type'] : null;
        header('Content-Type: application/json');
        
        if ($type) {
            QuestionPaperController::getFileInfo($type);
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Missing type parameter']);
        }
        exit;

    // Get student by registration number
    case $route === 'students/by-registration-number' && $method === 'GET':
        $studentController->getByRegistrationNumber();
        exit;

    // ❌ No Match: Return 404 JSON
    default:
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Endpoint not found']);
        break;
}
