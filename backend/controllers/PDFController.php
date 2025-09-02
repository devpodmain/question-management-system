<?php
// PDFController.php
require_once __DIR__ . '/../services/PDFService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/StudentService.php';
require_once __DIR__ . '/../vendor/autoload.php';

class PDFController {
    public function generateStudentList() {
        AuthMiddleware::requireLogin();
        $pdfService = new PDFService();
        $pdfService->generateStudentListPDF();
    }

    // Mass personalized download endpoint
    public function downloadAllPersonalizedPapers() {
        AuthMiddleware::requireTokenAuth();
        $studentService = new StudentService();
        $students = $studentService->getAllStudents($_GET['class'] ?? '', $_GET['section'] ?? '');
        $typeAPath = __DIR__ . '/../uploads/question_papers/type_a.pdf';
        $typeBPath = __DIR__ . '/../uploads/question_papers/type_b.pdf';
        $tmpDir = sys_get_temp_dir() . '/personalized_pdfs_' . uniqid();
        mkdir($tmpDir);
        $pdfPaths = [];
        foreach ($students as $student) {
            $type = $student['category'];
            $pdfPath = $type === 'A' ? $typeAPath : $typeBPath;
            $personalizedPdf = $this->createPersonalizedPDF($pdfPath, $student['registration_number'], $tmpDir);
            $pdfPaths[] = $personalizedPdf;
        }
        // Zip all PDFs
        $zipPath = $tmpDir . '/personalized_papers.zip';
        $zip = new \ZipArchive();
        $zip->open($zipPath, \ZipArchive::CREATE | \ZipArchive::OVERWRITE);
        foreach ($pdfPaths as $pdfFile) {
            $zip->addFile($pdfFile, basename($pdfFile));
        }
        $zip->close();
        // Output zip
        header('Content-Type: application/zip');
        header('Content-Disposition: attachment; filename="personalized_papers.zip"');
        readfile($zipPath);
        // Cleanup
        foreach ($pdfPaths as $pdfFile) unlink($pdfFile);
        unlink($zipPath);
        rmdir($tmpDir);
        exit;
    }

    private function createPersonalizedPDF($pdfPath, $registrationNumber, $tmpDir) {
        $outputPath = $tmpDir . '/' . $registrationNumber . '.pdf';
        $pdf = new \setasign\Fpdi\Fpdi();
        $pdf->setSourceFile($pdfPath);
        $tplIdx = $pdf->importPage(1);
        $pdf->AddPage();
        $pdf->useTemplate($tplIdx);
        $pdf->SetFont('Helvetica', 'B', 16);
        // Place at top right
        $margin = 10;
        $pdfWidth = $pdf->GetPageWidth();
        $pdf->SetXY($pdfWidth - $margin - 60, $margin); // 60 is an estimated width for the text
        $pdf->Cell(60, 10, $registrationNumber, 0, 1, 'R');
        $pdf->Output('F', $outputPath);
        return $outputPath;
    }
} 