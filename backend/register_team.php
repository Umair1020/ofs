<?php
// api/register_team.php - PHP Backend for Team Registration
header('Content-Type: application/json');
$input = json_decode(file_get_contents('php://input'), true);

// Database connection
$servername = "localhost";
$username = "root"; // Change to your DB user
$password = ""; // Change to your DB password
$dbname = "ofs_esports";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die(json_encode(['error' => 'Database connection failed']));
}

// Save to DB
$stmt = $conn->prepare("INSERT INTO teams (team_name, captain_email, members, game, event_id) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssssi", $input['teamName'], $input['captainEmail'], $input['members'], $input['game'], $input['eventId']);
$stmt->execute();
$teamId = $conn->insert_id;
$stmt->close();

// Send email with invitation card
$to = $input['captainEmail'];
$subject = "Your Team is Registered for OFS Event";
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: noreply@spotcommglobal.com" . "\r\n";

$message = file_get_contents('team_invitation_template.html'); // Load HTML template
$message = str_replace(['{{teamName}}', '{{eventTitle}}', '{{eventDate}}'], [$input['teamName'], getEventTitle($input['eventId'], $conn), getEventDate($input['eventId'], $conn)], $message);

mail($to, $subject, $message, $headers);

$conn->close();
echo json_encode(['success' => true]);

function getEventTitle($eventId, $conn) {
    $stmt = $conn->prepare("SELECT title FROM events WHERE id = ?");
    $stmt->bind_param("i", $eventId);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    return $row['title'];
}

function getEventDate($eventId, $conn) {
    $stmt = $conn->prepare("SELECT date FROM events WHERE id = ?");
    $stmt->bind_param("i", $eventId);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    return $row['date'];
}
?>

