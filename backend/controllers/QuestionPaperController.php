<?php
// QuestionPaperController.php
require_once __DIR__ . '/../services/QuestionPaperService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class QuestionPaperController {
    public function upload() {
        $decoded = \AuthMiddleware::requireTokenAuth();
        $userId = $decoded->user_id;
        $type = $_POST['type'] ?? '';
        $file = $_FILES['paper'] ?? null;
        $service = new QuestionPaperService();
        $result = $service->uploadPaper($type, $file, $userId);
        if ($result['success']) {
            echo json_encode(['success' => true, 'message' => 'Upload successful']);
        } else {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => $result['message']]);
        }
    }

    // Get info about uploaded question paper file for a given type
    public static function getFileInfo($type)
    {
        $allowedTypes = ['type_a', 'type_b'];
        if (!in_array($type, $allowedTypes)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid type']);
            return;
        }
        // Get user ID from token
        $userId = null;
        if (isset(getallheaders()['Authorization'])) {
            require_once __DIR__ . '/../middleware/AuthMiddleware.php';
            $decoded = \AuthMiddleware::decodeTokenFromHeader(getallheaders()['Authorization']);
            $userId = $decoded ? ($decoded->user_id ?? null) : null;
        }
        if (!$userId) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized']);
            return;
        }
        $filePath = __DIR__ . '/../uploads/question_papers/' . $type . '_' . $userId . '.pdf';
        $fileUrl = '/uploads/question_papers/' . $type . '_' . $userId . '.pdf';
        if (file_exists($filePath)) {
            echo json_encode([
                'exists' => true,
                'filename' => $type . '_' . $userId . '.pdf',
                'url' => $fileUrl
            ]);
        } else {
            echo json_encode([
                'exists' => false
            ]);
        }
    }
} 