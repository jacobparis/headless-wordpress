<?php
$env = static fn (string $key, string $fallback = ''): string => getenv($key) ?: $fallback;

define('DB_NAME', $env('WORDPRESS_DB_NAME', 'wordpress'));
define('DB_USER', $env('WORDPRESS_DB_USER', 'wordpress'));
define('DB_PASSWORD', $env('WORDPRESS_DB_PASSWORD', 'wordpress'));
define('DB_HOST', $env('WORDPRESS_DB_HOST', 'localhost'));
define('DB_CHARSET', 'utf8mb4');
define('DB_COLLATE', '');

define('AUTH_KEY', $env('WORDPRESS_AUTH_KEY', 'development-auth-key'));
define('SECURE_AUTH_KEY', $env('WORDPRESS_SECURE_AUTH_KEY', 'development-secure-auth-key'));
define('LOGGED_IN_KEY', $env('WORDPRESS_LOGGED_IN_KEY', 'development-logged-in-key'));
define('NONCE_KEY', $env('WORDPRESS_NONCE_KEY', 'development-nonce-key'));
define('AUTH_SALT', $env('WORDPRESS_AUTH_SALT', 'development-auth-salt'));
define('SECURE_AUTH_SALT', $env('WORDPRESS_SECURE_AUTH_SALT', 'development-secure-auth-salt'));
define('LOGGED_IN_SALT', $env('WORDPRESS_LOGGED_IN_SALT', 'development-logged-in-salt'));
define('NONCE_SALT', $env('WORDPRESS_NONCE_SALT', 'development-nonce-salt'));

$table_prefix = $env('WORDPRESS_TABLE_PREFIX', 'wp_');
define('WP_DEBUG', $env('WORDPRESS_DEBUG', '0') === '1');
define('DISALLOW_FILE_EDIT', true);
define('WP_AUTO_UPDATE_CORE', false);

if (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && str_contains($_SERVER['HTTP_X_FORWARDED_PROTO'], 'https')) {
    $_SERVER['HTTPS'] = 'on';
}

if (!empty($_SERVER['HTTP_X_FORWARDED_HOST'])) {
    $scheme = ($_SERVER['HTTPS'] ?? '') === 'on' ? 'https' : 'http';
    $public_url = $scheme . '://' . $_SERVER['HTTP_X_FORWARDED_HOST'];
    define('WP_HOME', $public_url);
    define('WP_SITEURL', $public_url);
}

if (!defined('ABSPATH')) {
    define('ABSPATH', __DIR__ . '/');
}

require_once ABSPATH . 'wp-settings.php';
