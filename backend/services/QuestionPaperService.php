<?php
// QuestionPaperService.php
require_once __DIR__ . '/../config/database.php';

class QuestionPaperService {
    public function uploadPaper($type, $file, $userId) {
        // Validate type
        if (!in_array($type, ['A', 'B'])) {
            return ['success' => false, 'message' => 'Invalid type'];
        }
        // Validate file
        if (!$file || $file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'message' => 'File upload error'];
        }
        if ($file['type'] !== 'application/pdf') {
            return ['success' => false, 'message' => 'Only PDF files allowed'];
        }
        if ($file['size'] > 5 * 1024 * 1024) { // 5MB limit
            return ['success' => false, 'message' => 'File too large (max 5MB)'];
        }
        // Store file as type_a_{userId}.pdf or type_b_{userId}.pdf
        $uploadDir = __DIR__ . '/../uploads/question_papers/';
        $filename = ($type === 'A' ? 'type_a_' : 'type_b_') . $userId . '.pdf';
        $filePath = $uploadDir . $filename;
        if (!move_uploaded_file($file['tmp_name'], $filePath)) {
            return ['success' => false, 'message' => 'Failed to save file'];
        }
        // Insert DB record
        $conn = getDbConnection();
        $stmt = $conn->prepare('INSERT INTO question_papers (type, file_path, uploaded_by) VALUES (?, ?, ?)');
        $relPath = 'uploads/question_papers/' . $filename;
        $stmt->bind_param('ssi', $type, $relPath, $userId);
        $ok = $stmt->execute();
        $stmt->close();
        $conn->close();
        if ($ok) {
            return ['success' => true];
        } else {
            return ['success' => false, 'message' => 'DB error'];
        }
    }
} 