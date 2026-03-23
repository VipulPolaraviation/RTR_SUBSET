<?php
// openai_proxy.php - Minimal OpenAI relay for JSON + Whisper multipart + TTS

// ------------ CONFIG ------------
// $ALLOWED_ORIGIN = "https://ashutoshchopra.in";   // your site
//$ALLOWED_ORIGIN = "https://localhost:8000"; 
// here add from vipul 
$TIMEOUT = 60;                                   // seconds
$ALLOWED_PATHS = [
  "/v1/chat/completions",
  "/v1/audio/transcriptions",
  "/v1/audio/translations",
  "/v1/audio/speech",           // <-- ADDED FOR TTS
  "/v1/embeddings",
];
// --------------------------------

// CORS
$origin = $_SERVER['HTTP_ORIGIN'] ?? "";
if ($origin === $ALLOWED_ORIGIN) {
  header("Access-Control-Allow-Origin: $ALLOWED_ORIGIN");
} else {
  // Optional: reflect only same-origin to avoid surprises
  header("Access-Control-Allow-Origin: $ALLOWED_ORIGIN");
}
header("Vary: Origin");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Max-Age: 600");

// Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

// Safety checks
if (!$OPENAI_API_KEY) {
  http_response_code(500);
  header("Content-Type: application/json");
  echo json_encode(["error" => ["message" => "Server missing OPENAI_API_KEY"]]);
  exit;
}

$path = $_GET['path'] ?? "";
if (!in_array($path, $ALLOWED_PATHS, true)) {
  http_response_code(400);
  header("Content-Type: application/json");
  echo json_encode(["error" => ["message" => "Disallowed or missing path"]]);
  exit;
}

$openaiUrl = "https://api.openai.com" . $path;
$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'POST') {
  http_response_code(405);
  header("Content-Type: application/json");
  echo json_encode(["error" => ["message" => "Only POST supported"]]);
  exit;
}

$ch = curl_init($openaiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_TIMEOUT, $TIMEOUT);

// Decide JSON vs multipart
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$headers = ["Authorization: Bearer $OPENAI_API_KEY"];
if (stripos($contentType, 'application/json') === 0) {
  $raw = file_get_contents("php://input");
  curl_setopt($ch, CURLOPT_HTTPHEADER, array_merge($headers, ["Content-Type: application/json"]));
  curl_setopt($ch, CURLOPT_POSTFIELDS, $raw ?: "{}");
} else {
  // Treat as multipart/form-data (Whisper etc.)
  $postFields = [];
  // text fields
  foreach ($_POST as $k => $v) $postFields[$k] = $v;
  // file fields
  foreach ($_FILES as $k => $f) {
    if (is_array($f['tmp_name'])) {
      // Handle multi-file arrays if ever used
      foreach ($f['tmp_name'] as $i => $tmp) {
        if (is_uploaded_file($tmp)) {
          $postFields[$k."[$i]"] = new CURLFile($tmp, $f['type'][$i] ?? 'application/octet-stream', $f['name'][$i] ?? 'file');
        }
      }
    } else if (is_uploaded_file($f['tmp_name'])) {
      $postFields[$k] = new CURLFile($f['tmp_name'], $f['type'] ?? 'application/octet-stream', $f['name'] ?? 'file');
    }
  }
  // Let cURL set the multipart boundary and header
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $postFields);
}

$response = curl_exec($ch);
$http     = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$responseContentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
$err      = curl_error($ch);
curl_close($ch);

// If cURL failed or returned no HTTP code, log debug info for diagnosis
if ($response === false || !$http) {
  $log = [
    'time' => date('c'),
    'err' => $err,
    'http_code' => $http,
    'response_content_type' => $responseContentType,
    'request_content_type' => $contentType,
    'files' => array_keys($_FILES),
    'post_keys' => array_keys($_POST),
    'get' => $_GET,
    'url' => $openaiUrl
  ];
  error_log("openai_proxy debug: " . json_encode($log));
}

http_response_code($http ?: 500);

// Return correct content type - important for TTS which returns audio/mpeg
if ($responseContentType) {
  header("Content-Type: $responseContentType");
} else {
  header("Content-Type: application/json");
}

echo $response !== false ? $response : json_encode(["error" => ["message" => "cURL error: $err"]]);
