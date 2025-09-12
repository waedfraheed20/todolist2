<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$pdo = new PDO("mysql:host=localhost;dbname=todo_db;charset=utf8", "root", "");

$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET") {
    $stmt = $pdo->query("SELECT * FROM tasks");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("INSERT INTO tasks (text, done) VALUES (?, ?)");
    $stmt->execute([$data['text'], $data['done'] ? 1 : 0]);
    echo json_encode(["id" => $pdo->lastInsertId()]);
    exit;
}

if ($method === "DELETE") {
    parse_str($_SERVER["QUERY_STRING"], $params);
    if (isset($params['id'])) {
        $stmt = $pdo->prepare("DELETE FROM tasks WHERE id=?");
        $stmt->execute([$params['id']]);
        echo json_encode(["success" => true]);
    }
    exit;
}
