<?php
// log_login.php — mandatory device geolocation + audit trail + email
header('Content-Type: text/plain');

// ===== Settings =====
$logFile = __DIR__ . '/logins.txt';
$toEmail = 'ashutosh.chopra@polarisaviation.in';
$subject = 'New Google Login - RTRA';

// ===== Inputs from client =====
$email   = $_POST['email']     ?? '';
$date    = $_POST['date']      ?? '';
$time    = $_POST['time']      ?? '';
$tz      = $_POST['tz']        ?? '';
$locale  = $_POST['locale']    ?? '';
$lat     = isset($_POST['lat']) ? trim($_POST['lat']) : '';
$lon     = isset($_POST['lon']) ? trim($_POST['lon']) : '';
$acc     = isset($_POST['acc']) ? trim($_POST['acc']) : '';
$source  = $_POST['geo_source'] ?? '';

// ===== Validate required fields =====
if (!$email || !$date || !$time) {
  http_response_code(400);
  echo "Missing email/date/time";
  exit;
}
if ($source !== 'device' || $lat === '' || $lon === '') {
  http_response_code(400);
  echo "Device geolocation required";
  exit;
}

// ===== IP + UA (respect common proxy/CDN headers) =====
function client_ip() {
  $keys = [
    'HTTP_CF_CONNECTING_IP',    // Cloudflare
    'HTTP_X_FORWARDED_FOR',     // proxies; first is original
    'HTTP_X_REAL_IP',
    'REMOTE_ADDR'
  ];
  foreach ($keys as $k) {
    if (!empty($_SERVER[$k])) {
      $val = $_SERVER[$k];
      if ($k === 'HTTP_X_FORWARDED_FOR') {
        $parts = explode(',', $val);
        return trim($parts[0]);
      }
      return trim($val);
    }
  }
  return 'Unknown';
}
$ip        = client_ip();
$userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';
$serverTs  = date('Y-m-d H:i:s');

// ===== Prepare log line =====
$fields = [
  "TS=$serverTs",
  "EMAIL=$email",
  "IP=$ip",
  "DEVLOC=($lat,$lon)" . ($acc!=='' ? "±{$acc}m" : ""),
  $tz ? "TZ=$tz" : null,
  $locale ? "LOCALE=$locale" : null,
  "UA=$userAgent"
];
$line = implode(' | ', array_values(array_filter($fields))) . PHP_EOL;

// ===== Write log file (creates if missing) =====
if (!is_writable(__DIR__)) {
  http_response_code(500);
  echo "Directory not writable: " . __DIR__;
  exit;
}
if (@file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX) === false) {
  http_response_code(500);
  echo "Failed to write log";
  exit;
}

// ===== Email notification =====
$body =
  "Date: $date\n" .
  "Time: $time\n" .
  "Email: $email\n" .
  "IP: $ip\n" .
  "Device Location: $lat,$lon" . ($acc!=='' ? " (±{$acc} m)" : "") . "\n" .
  "Timezone: $tz\n" .
  "Locale: $locale\n" .
  "User-Agent: $userAgent\n" .
  "Server Time: $serverTs\n";

$headers = "From: noreply@{$_SERVER['SERVER_NAME']}";
@mail($toEmail, $subject, $body, $headers);

echo "OK";
