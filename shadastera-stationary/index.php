<?php
/**
 * Main Index Fallback Template
 * Routes directly to the Shadastera Stationary storefront experience or standard posts loop.
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

// Load the full storefront experience so the theme works out-of-the-box regardless of Reading settings
require get_template_directory() . '/front-page.php';
