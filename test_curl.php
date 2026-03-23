<?php
$ch = curl_init("https://api.openai.com/v1/models");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$res = curl_exec($ch);
if($res === false) {
    echo "cURL Error: " . curl_error($ch);
} else {
    echo "Success: HTTP " . curl_getinfo($ch, CURLINFO_HTTP_CODE);
}
?>
