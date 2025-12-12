<?php
// api/register_guest.php - PHP Backend for Guest Registration
header('Content-Type: application/json');
$input = json_decode(file_get_contents('php://input'), true);

// Database connection (same as above)
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(['error' => 'Database connection failed']));
}

// Save to DB and get auto-increment ID as pass number
$stmt = $conn->prepare("INSERT INTO guests (name, email, event_id) VALUES (?, ?, ?)");
$stmt->bind_param("ssi", $input['name'], $input['email'], $input['eventId']);
$stmt->execute();
$passNumber = $conn->insert_id; // Sequential starting from 1
$stmt->close();

// Generate QR code URL (using Google Chart API for simplicity)
$qrData = "OFS Guest Pass #$passNumber for Event ID: " . $input['eventId'];
$qrUrl = "https://chart.googleapis.com/chart?chs=200x200&cht=qr&chl=" . urlencode($qrData) . "&choe=UTF-8";

// Send email with guest pass
$to = $input['email'];
$subject = "Your OFS Guest Pass";
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: noreply@spotcommglobal.com" . "\r\n";

$message = file_get_contents('guest_pass_template.html');
$message = str_replace(['{{name}}', '{{passNumber}}', '{{eventTitle}}', '{{eventDate}}', '{{qrUrl}}'], [$input['name'], $passNumber, getEventTitle($input['eventId'], $conn), getEventDate($input['eventId'], $conn), $qrUrl], $message);

mail($to, $subject, $message, $headers);

$conn->close();
echo json_encode(['success' => true]);
?>

