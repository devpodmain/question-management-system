<?php
// StudentController.php
require_once __DIR__ . '/../services/StudentService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class StudentController {
    public function create() {
        $decoded = AuthMiddleware::requireTokenAuth();
        $data = json_decode(file_get_contents('php://input'), true);
        $userId = $decoded->user_id;
        $class = $data['class'] ?? '';
        $section = $data['section'] ?? '';
        $service = new StudentService();
        $result = $service->createStudent($data, $userId, $class, $section);
        if ($result['success']) {
            echo json_encode(['success' => true, 'student' => $result['student']]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $result['message']]);
        }
    }

    public function viewAll() {
        AuthMiddleware::requireTokenAuth();
        $class = $_GET['class'] ?? '';
        $section = $_GET['section'] ?? '';
        $service = new StudentService();
        $students = $service->getAllStudents($class, $section);
        echo json_encode(['success' => true, 'students' => $students]);
    }

    public function update($id) {
        $decoded = AuthMiddleware::requireTokenAuth();
        $data = json_decode(file_get_contents('php://input'), true);
        $class = $data['class'] ?? '';
        $section = $data['section'] ?? '';
        $service = new StudentService();
        $result = $service->updateStudent($id, $data, $class, $section);
        if ($result['success']) {
            echo json_encode(['success' => true, 'student' => $result['student']]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $result['message']]);
        }
    }

    public function delete($id) {
        $decoded = AuthMiddleware::requireTokenAuth();
        $service = new StudentService();
        $result = $service->deleteStudent($id);
        if ($result['success']) {
            echo json_encode(['success' => true]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $result['message']]);
        }
    }

    public function uploadCSV() {
        $decoded = AuthMiddleware::requireTokenAuth();
        $userId = $decoded->user_id;
        $file = $_FILES['csv'] ?? null;
        $class = $_POST['class'] ?? '';
        $section = $_POST['section'] ?? '';
        $subject = $_POST['subject'] ?? null;
        $service = new StudentService();
        $result = $service->bulkUploadCSV($file, $userId, $class, $section, $subject);
        if ($result['success']) {
            echo json_encode(['success' => true, 'inserted' => $result['inserted']]);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $result['message']]);
        }
    }

    public function getByRegistrationNumber() {
        AuthMiddleware::requireTokenAuth();
        $registration_number = $_GET['registration_number'] ?? '';
        if (!$registration_number) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Missing registration number']);
            return;
        }
        $service = new StudentService();
        $student = $service->getStudentByRegistrationNumber($registration_number);
        if ($student) {
            echo json_encode(['success' => true, 'student' => $student]);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Student not found']);
        }
    }
} 