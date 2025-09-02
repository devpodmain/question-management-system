<?php
// StudentService.php
require_once __DIR__ . '/../config/database.php';

class StudentService {
    public function createStudent($data, $userId, $class, $section) {
        if (!isset($data['registration_number'], $data['category'], $data['subject'])) {
            return ['success' => false, 'message' => 'Missing fields'];
        }
        if (!in_array($data['category'], ['A', 'B'])) {
            return ['success' => false, 'message' => 'Invalid category'];
        }
        // Only save category info in student_categories
        $this->saveStudentCategory($data['registration_number'], $data['category'], $data['subject'], $userId);
        return ['success' => true];
    }

    public function getAllStudents($class, $section) {
        $conn = getDbConnection();
        $stmt = $conn->prepare('SELECT s.*, sc.category as category, sc.subject, sc.user_id as cat_user_id FROM students s LEFT JOIN student_categories sc ON s.registration_number = sc.registration_number WHERE s.class = ? AND s.section = ?');
        $stmt->bind_param('ss', $class, $section);
        $stmt->execute();
        $result = $stmt->get_result();
        $students = [];
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }
        $stmt->close();
        $conn->close();
        return $students;
    }

    public function updateStudent($id, $data, $class, $section) {
        if (!isset($data['registration_number'], $data['category'], $data['subject'])) {
            return ['success' => false, 'message' => 'Missing fields'];
        }
        if (!in_array($data['category'], ['A', 'B'])) {
            return ['success' => false, 'message' => 'Invalid category'];
        }
        // Only update category info in student_categories
        $this->saveStudentCategory($data['registration_number'], $data['category'], $data['subject'], $data['user_id'] ?? 0);
        return ['success' => true];
    }

    public function deleteStudent($id) {
        $conn = getDbConnection();
        $stmt = $conn->prepare('DELETE FROM students WHERE id = ?');
        $stmt->bind_param('i', $id);
        $ok = $stmt->execute();
        $stmt->close();
        $conn->close();
        if ($ok) {
            return ['success' => true];
        } else {
            return ['success' => false, 'message' => 'DB error'];
        }
    }

    public function bulkUploadCSV($file, $userId, $class, $section, $subject = null) {
        if (!$file || $file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'message' => 'File upload error'];
        }
        if (mime_content_type($file['tmp_name']) !== 'text/plain' && mime_content_type($file['tmp_name']) !== 'text/csv' && mime_content_type($file['tmp_name']) !== 'application/vnd.ms-excel') {
            return ['success' => false, 'message' => 'Invalid file type'];
        }
        $handle = fopen($file['tmp_name'], 'r');
        if (!$handle) {
            return ['success' => false, 'message' => 'Failed to open file'];
        }
        $conn = getDbConnection();
        $inserted = 0;
        while (($row = fgetcsv($handle)) !== false) {
            // Expect: registration_number, name, category
            if (count($row) < 3) continue;
            $registration_number = trim($row[0]);
            $name = trim($row[1]); // not used here, but could be saved if needed
            $category = trim($row[2]);
            if (!in_array($category, ['A', 'B'])) continue;
            // Use subject from POST, not from CSV
            $this->saveStudentCategory($registration_number, $category, $subject, $userId);
            $inserted++;
        }
        fclose($handle);
        $conn->close();
        return ['success' => true, 'inserted' => $inserted];
    }

    public function getStudentByRegistrationNumber($registration_number) {
        $conn = getDbConnection();
        $stmt = $conn->prepare('SELECT name FROM students WHERE registration_number = ? LIMIT 1');
        $stmt->bind_param('s', $registration_number);
        $stmt->execute();
        $result = $stmt->get_result();
        $student = $result->fetch_assoc();
        $stmt->close();
        $conn->close();
        return $student ?: null;
    }

    private function saveStudentCategory($registration_number, $category, $subject, $user_id) {
        $conn = getDbConnection();
        $stmt = $conn->prepare('INSERT INTO student_categories (registration_number, category, subject, user_id) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE category = VALUES(category), user_id = VALUES(user_id)');
        $stmt->bind_param('sssi', $registration_number, $category, $subject, $user_id);
        $stmt->execute();
        $stmt->close();
        $conn->close();
    }
} 