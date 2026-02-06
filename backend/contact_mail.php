<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

// Read JSON input
$data = json_decode(file_get_contents("php://input"), true);

$name    = trim($data['name'] ?? '');
$email   = trim($data['email'] ?? '');
$subject = trim($data['subject'] ?? '');
$message = trim($data['message'] ?? '');

if (!$name || !$email || !$subject || !$message) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

$mail = new PHPMailer(true);

try {
    // ================= SMTP (GoDaddy) =================
    $mail->isSMTP();
    $mail->Host       = "smtpout.secureserver.net";
    $mail->SMTPAuth   = true;
    $mail->Username   = "marketing@ofs.gg";
    $mail->Password   = "Marketing@123_"; 
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // ================= Email Headers =================
    $mail->setFrom("marketing@ofs.gg", "Offstrike Contact");
    $mail->addAddress("marketing@ofs.gg"); 
    $mail->addReplyTo($email, $name);

    // ================= Email Content =================
    $mail->isHTML(true);
    $mail->Subject = "New Contact Form: " . ucfirst($subject);

    $mail->Body = "
        <h3>New Contact Form Submission</h3>
        <p><b>Name:</b> {$name}</p>
        <p><b>Email:</b> {$email}</p>
        <p><b>Subject:</b> {$subject}</p>
        <p><b>Message:</b><br>{$message}</p>
    ";

    $mail->send();

    echo json_encode([
        "success" => true,
        "message" => "Message sent successfully"
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Mailer Error",
        "error" => $mail->ErrorInfo
    ]);
}
