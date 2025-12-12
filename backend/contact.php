<?php
// api/contact.php - Updated for Contact Form (add this endpoint and update Contact.tsx to POST to /api/contact.php)
header('Content-Type: application/json');
$input = json_decode(file_get_contents('php://input'), true);

$to = "contact@spotcommglobal.com";
$subject = $input['subject'] ? $input['subject'] : "Contact Form Submission";
$headers = "From: noreply@spotcommglobal.com" . "\r\n" .
           "Reply-To: " . $input['email'] . "\r\n" .
           "Content-type:text/html;charset=UTF-8" . "\r\n";

$message = "<h1>New Contact Message</h1>
            <p><strong>Name:</strong> " . htmlspecialchars($input['name']) . "</p>
            <p><strong>Email:</strong> " . htmlspecialchars($input['email']) . "</p>
            <p><strong>Subject:</strong> " . htmlspecialchars($input['subject']) . "</p>
            <p><strong>Message:</strong> " . nl2br(htmlspecialchars($input['message'])) . "</p>
            <p>Powered by SpotComm Global x Vider Media</p>";

mail($to, $subject, $message, $headers);

echo json_encode(['success' => true]);
?>