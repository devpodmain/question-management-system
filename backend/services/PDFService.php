<?php
// PDFService.php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/tcpdf_include.php';
// For email
require_once __DIR__ . '/../utils/phpmailer_include.php'; // Assume PHPMailer is included here

class PDFService {
    public function generateStudentListPDF() {
        session_start();
        $user = $_SESSION['user'];
        $conn = getDbConnection();
        if ($user['role'] === 'admin') {
            $result = $conn->query('SELECT register_number, name, category FROM students ORDER BY register_number');
        } else {
            $stmt = $conn->prepare('SELECT register_number, name, category FROM students WHERE created_by = ? ORDER BY register_number');
            $stmt->bind_param('i', $user['id']);
            $stmt->execute();
            $result = $stmt->get_result();
        }
        $students = [];
        while ($row = $result->fetch_assoc()) {
            $row['question_paper_type'] = $row['category']; // A or B, matches paper type
            $students[] = $row;
        }
        $conn->close();

        // Create PDF
        $pdf = new TCPDF();
        $pdf->SetCreator('QMS');
        $pdf->SetAuthor('QMS System');
        $pdf->SetTitle('Student List');
        $pdf->AddPage();
        $pdf->SetFont('helvetica', '', 12);
        $html = '<h2>Student List</h2>';
        $html .= '<table border="1" cellpadding="4"><thead><tr><th>Register Number</th><th>Name</th><th>Category</th><th>Question Paper Type</th></tr></thead><tbody>';
        foreach ($students as $student) {
            $html .= '<tr>';
            $html .= '<td>' . htmlspecialchars($student['register_number']) . '</td>';
            $html .= '<td>' . htmlspecialchars($student['name']) . '</td>';
            $html .= '<td>' . htmlspecialchars($student['category']) . '</td>';
            $html .= '<td>' . htmlspecialchars($student['question_paper_type']) . '</td>';
            $html .= '</tr>';
        }
        $html .= '</tbody></table>';
        $pdf->writeHTML($html, true, false, true, false, '');

        // Check if email is requested
        $email = $_POST['email'] ?? null;
        if ($email) {
            // Save PDF to temp file
            $tmpFile = tempnam(sys_get_temp_dir(), 'student_list_') . '.pdf';
            $pdf->Output($tmpFile, 'F');
            $this->sendPDFByEmail($email, $tmpFile);
            unlink($tmpFile);
            echo json_encode(['success' => true, 'message' => 'PDF emailed to ' . $email]);
            exit;
        } else {
            // Output PDF for download
            $pdf->Output('student_list.pdf', 'D');
            exit;
        }
    }

    private function sendPDFByEmail($to, $pdfPath) {
        $mail = new PHPMailer(true);
        try {
            // Server settings
            $mail->isSMTP();
            $mail->Host = 'smtp.example.com'; // Set your SMTP server
            $mail->SMTPAuth = true;
            $mail->Username = 'your_email@example.com';
            $mail->Password = 'your_email_password';
            $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = 587;

            // Recipients
            $mail->setFrom('your_email@example.com', 'QMS System');
            $mail->addAddress($to);

            // Attachments
            $mail->addAttachment($pdfPath, 'student_list.pdf');

            // Content
            $mail->isHTML(true);
            $mail->Subject = 'Student List PDF';
            $mail->Body    = 'Please find attached the student list PDF.';

            $mail->send();
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Mailer Error: ' . $mail->ErrorInfo]);
            exit;
        }
    }
} 