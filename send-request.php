<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, string $code): void {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'code' => $code]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, 'method');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0])) !== 'application/json') {
    reply(415, 'format');
}
$raw = file_get_contents('php://input', false, null, 0, 8193);
if ($raw === false || strlen($raw) > 8192) reply(413, 'size');
$data = json_decode($raw, true, 8);
if (!is_array($data)) reply(400, 'invalid');
// Discard submissions with a filled trap before loading any delivery credentials.
if (($data['company_website'] ?? null) !== '') reply(422, 'invalid');
foreach (['name', 'contact', 'project'] as $field) {
    if (!isset($data[$field]) || !is_string($data[$field])) reply(400, 'invalid');
}
$directions = ['site-design' => 'Дизайн сайта', 'new-site' => 'Новый сайт', 'redesign' => 'Редизайн сайта', 'ai-media' => 'AI-изображения или видео', 'rebranding' => 'Ребрендинг', 'site-animation' => 'Анимация для сайта', 'other' => 'Другое'];
$direction = $data['direction'] ?? '';
if (!is_string($direction) || ($direction !== '' && !isset($directions[$direction]))) reply(422, 'invalid');
$name = trim($data['name']);
$contact = trim($data['contact']);
$project = trim(str_replace(["\r\n", "\r"], "\n", $data['project']));
$validName = preg_match("~^\p{L}[\p{L}\p{M} .'’-]{0,59}$~uD", $name);
$telegram = preg_replace('~^(?:@|(?:https?://)?t\.me/)~i', '', $contact);
$telegram = preg_replace('~/$~', '', $telegram);
$isTelegram = preg_match('~^[a-z][a-z0-9_]{4,31}$~iD', $telegram) && substr($telegram, -1) !== '_';
$digits = preg_replace('~\D~', '', $contact);
$isPhone = preg_match('~^\+?[0-9 ().-]+$~D', $contact)
    && strlen($digits) >= 7 && strlen($digits) <= 15 && preg_match('~[1-9]~', $digits)
    && !(substr($contact, 0, 1) === '+' && substr($digits, 0, 1) === '0');
if (!$validName || strlen($contact) > 80 || !($isTelegram || $isPhone)
    || !preg_match('~^.{0,500}$~usD', $project)
    || preg_match('~[\x00-\x08\x0B-\x1F\x7F]~', $project)) reply(422, 'invalid');

$token = getenv('PORTFOLIO_TELEGRAM_TOKEN') ?: '';
$chatId = getenv('PORTFOLIO_TELEGRAM_CHAT_ID') ?: '';
// Optional hosting setup: an owner-only JSON file beside (not inside) the web root.
if ($token === '' || $chatId === '') {
    $root = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($root && dirname($root) !== $root) {
        $path = dirname($root) . DIRECTORY_SEPARATOR . 'portfolio-telegram.private.json';
        if (is_readable($path)) {
            $config = json_decode((string) @file_get_contents($path, false, null, 0, 4096), true);
            if (is_array($config)) {
                $token = $token ?: ($config['token'] ?? '');
                $chatId = $chatId ?: ($config['chat_id'] ?? '');
            }
        }
    }
}
if (!is_string($token) || !preg_match('~^[0-9]+:[A-Za-z0-9_-]{20,100}$~D', $token)
    || !is_string($chatId) || !preg_match('~^-?[0-9]{1,20}$~D', $chatId)
    || !function_exists('curl_init')) reply(503, 'unavailable');

// Bound abuse without storing names, contacts, message text, or raw IP addresses.
$key = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', $token);
$statePath = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'portfolio-request-' . hash('sha256', __FILE__) . '.json';
umask(0077);
$lock = @fopen($statePath, 'c+');
if (!$lock || !flock($lock, LOCK_EX)) reply(503, 'unavailable');
$state = json_decode((string) stream_get_contents($lock, 32768), true);
$minute = (int) floor(time() / 60);
if (!is_array($state) || ($state['minute'] ?? null) !== $minute) {
    $state = ['minute' => $minute, 'total' => 0, 'keys' => []];
}
if ($state['total'] >= 24 || ($state['keys'][$key] ?? 0) >= 3) {
    fclose($lock);
    header('Retry-After: 60');
    reply(429, 'rate');
}
$state['total']++;
$state['keys'][$key] = ($state['keys'][$key] ?? 0) + 1;
rewind($lock);
$saved = ftruncate($lock, 0) && fwrite($lock, json_encode($state)) !== false && fflush($lock);
fclose($lock);
if (!$saved) reply(503, 'unavailable');

$normalized = $isTelegram ? '@' . $telegram : (substr($contact, 0, 1) === '+' ? '+' : '') . $digits;
$message = "Новая заявка с портфолио\nИмя: " . $name . "\nКонтакт: " . $normalized;
if ($direction !== '') $message .= "\nЗадача: " . $directions[$direction];
if ($project !== '') $message .= "\n\nО проекте:\n" . $project;
$curl = curl_init('https://api.telegram.org/bot' . $token . '/sendMessage');
curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode([
        'chat_id' => $chatId, 'text' => $message,
        'link_preview_options' => ['is_disabled' => true],
    ], JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 4,
    CURLOPT_TIMEOUT => 8,
]);
$result = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);
$telegramResult = is_string($result) ? json_decode($result, true) : null;
if ($status !== 200 || ($telegramResult['ok'] ?? false) !== true) reply(502, 'delivery');
reply(200, 'sent');
