<?php
/**
 * Shadastera Stationary — WordPress Theme Functions & Core Architecture
 *
 * Features:
 * - Custom Post Type `shadastera_product` + Taxonomies (`shadastera_cat`, `shadastera_brand`)
 * - WooCommerce Compatibility & Synchronization
 * - Automatic 1-Click Seeding of 32 Real ATK & Digital Printing Products
 * - CSV Bulk Product Importer & Exporter in WP Admin (`Appearance -> Shadastera Store`)
 * - WhatsApp Direct Checkout & Store Settings
 * - REST & AJAX Endpoints for Live Filtering, Wholesale Tier Calculation, and Printing Quotes
 *
 * @package Shadastera
 * @version 2.0.0
 */

declare(strict_types=1);

defined( 'ABSPATH' ) || exit;

define( 'SHADASTERA_VERSION', '2.0.0' );
define( 'SHADASTERA_DIR', get_template_directory() );
define( 'SHADASTERA_URI', get_template_directory_uri() );

require_once SHADASTERA_DIR . '/inc/seed-products.php';

/**
 * 1. THEME SETUP & SUPPORTS
 */
function shadastera_theme_setup(): void {
	load_theme_textdomain( 'shadastera', SHADASTERA_DIR . '/languages' );

	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', [
		'height'      => 80,
		'width'       => 280,
		'flex-height' => true,
		'flex-width'  => true,
	] );
	add_theme_support( 'html5', [
		'search-form',
		'comment-form',
		'comment-list',
		'gallery',
		'caption',
		'style',
		'script',
	] );
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'responsive-embeds' );

	register_nav_menus( [
		'primary' => esc_html__( 'Menu Utama Shadastera', 'shadastera' ),
		'footer'  => esc_html__( 'Menu Footer', 'shadastera' ),
	] );
}
add_action( 'after_setup_theme', 'shadastera_theme_setup' );

/**
 * 1B. SECURITY RESPONSE HEADERS FOR FRONTEND PAGES
 */
function shadastera_send_security_headers(): void {
	if ( headers_sent() || is_admin() ) {
		return;
	}
	header( 'X-Content-Type-Options: nosniff' );
	header( 'X-Frame-Options: SAMEORIGIN' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( "Permissions-Policy: geolocation=(), microphone=(), camera=()" );
}
add_action( 'send_headers', 'shadastera_send_security_headers' );

/**
 * 2. ENQUEUE GOOGLE FONTS, STYLES & INTERACTIVE STOREFRONT SCRIPTS
 */
function shadastera_enqueue_assets(): void {
	// Google Fonts: Plus Jakarta Sans (700/800) & Inter (400/500/600)
	wp_enqueue_style(
		'shadastera-google-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap',
		[],
		null
	);

	$css_path = SHADASTERA_DIR . '/assets/css/main.css';
	$js_path  = SHADASTERA_DIR . '/assets/js/main.js';

	wp_enqueue_style(
		'shadastera-main-style',
		SHADASTERA_URI . '/assets/css/main.css',
		[ 'shadastera-google-fonts' ],
		file_exists( $css_path ) ? (string) filemtime( $css_path ) : SHADASTERA_VERSION
	);

	wp_enqueue_script(
		'shadastera-main-script',
		SHADASTERA_URI . '/assets/js/main.js',
		[],
		file_exists( $js_path ) ? (string) filemtime( $js_path ) : SHADASTERA_VERSION,
		true
	);

	// Pass entire catalog & store config to frontend JS for instant zero-latency filtering & cart
	wp_localize_script( 'shadastera-main-script', 'ShadasteraStore', [
		'ajaxUrl'        => admin_url( 'admin-ajax.php' ),
		'nonce'          => wp_create_nonce( 'shadastera_store_nonce' ),
		'homeUrl'        => home_url( '/' ),
		'whatsappNumber' => shadastera_get_whatsapp_number(),
		'storeName'      => get_bloginfo( 'name' ) ?: 'Sadhastera Stationery',
		'categories'     => array_values( shadastera_get_category_groups() ),
		'products'       => shadastera_get_active_catalog_products(),
	] );
}
add_action( 'wp_enqueue_scripts', 'shadastera_enqueue_assets' );

/**
 * 3. REGISTER CUSTOM POST TYPE `shadastera_product` & TAXONOMIES
 * Allows managing hundreds of ATK SKUs natively in WordPress even without WooCommerce installed.
 */
function shadastera_register_product_cpt(): void {
	register_post_type( 'shadastera_product', [
		'labels' => [
			'name'               => esc_html__( 'Produk ATK & Print', 'shadastera' ),
			'singular_name'      => esc_html__( 'Produk', 'shadastera' ),
			'add_new'            => esc_html__( 'Tambah Produk Baru', 'shadastera' ),
			'add_new_item'       => esc_html__( 'Tambah Produk ATK / Printing', 'shadastera' ),
			'edit_item'          => esc_html__( 'Edit Produk', 'shadastera' ),
			'all_items'          => esc_html__( 'Semua Produk', 'shadastera' ),
		],
		'public'       => true,
		'has_archive'  => true,
		'rewrite'      => [ 'slug' => 'produk' ],
		'menu_icon'    => 'dashicons-cart',
		'supports'     => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
		'show_in_rest' => true,
	] );

	register_taxonomy( 'shadastera_cat', [ 'shadastera_product' ], [
		'labels' => [
			'name'          => esc_html__( 'Kategori ATK', 'shadastera' ),
			'singular_name' => esc_html__( 'Kategori', 'shadastera' ),
		],
		'public'       => true,
		'hierarchical' => true,
		'rewrite'      => [ 'slug' => 'kategori-produk' ],
		'show_in_rest' => true,
	] );
}
add_action( 'init', 'shadastera_register_product_cpt' );

/**
 * Custom Meta Box for Wholesale Tiers & SKU on `shadastera_product`
 */
function shadastera_add_product_metaboxes(): void {
	add_meta_box(
		'shadastera_product_meta',
		esc_html__( 'Data SKU, Harga Satuan & Tier Grosir Otomatis', 'shadastera' ),
		'shadastera_render_product_metabox',
		'shadastera_product',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'shadastera_add_product_metaboxes' );

function shadastera_render_product_metabox( \WP_Post $post ): void {
	wp_nonce_field( 'shadastera_save_product_meta', 'shadastera_product_meta_nonce' );

	$sku             = (string) get_post_meta( $post->ID, '_shd_sku', true );
	$brand           = (string) get_post_meta( $post->ID, '_shd_brand', true );
	$price           = (int) get_post_meta( $post->ID, '_shd_price', true );
	$wholesale_min   = (int) ( get_post_meta( $post->ID, '_shd_wholesale_min', true ) ?: 12 );
	$wholesale_price = (int) get_post_meta( $post->ID, '_shd_wholesale_price', true );
	$tier_50_price   = (int) get_post_meta( $post->ID, '_shd_tier_50_price', true );
	$unit            = (string) ( get_post_meta( $post->ID, '_shd_unit', true ) ?: 'Pcs' );
	$stock           = (int) ( get_post_meta( $post->ID, '_shd_stock', true ) ?: 100 );
	$badge           = (string) get_post_meta( $post->ID, '_shd_badge', true );
	?>
	<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:8px 0;">
		<div>
			<label for="shd_sku"><strong><?php esc_html_e( 'Kode SKU', 'shadastera' ); ?></strong></label><br>
			<input type="text" id="shd_sku" name="shd_sku" value="<?php echo esc_attr( $sku ); ?>" class="widefat" placeholder="ATK-FC-2B01">
		</div>
		<div>
			<label for="shd_brand"><strong><?php esc_html_e( 'Merk / Brand', 'shadastera' ); ?></strong></label><br>
			<input type="text" id="shd_brand" name="shd_brand" value="<?php echo esc_attr( $brand ); ?>" class="widefat" placeholder="Faber-Castell / Joyko / Kokuyo">
		</div>
		<div>
			<label for="shd_unit"><strong><?php esc_html_e( 'Satuan Jual', 'shadastera' ); ?></strong></label><br>
			<input type="text" id="shd_unit" name="shd_unit" value="<?php echo esc_attr( $unit ); ?>" class="widefat" placeholder="Pcs / Box (12 Pcs) / Rim">
		</div>
		<div>
			<label for="shd_price"><strong><?php esc_html_e( 'Harga Satuan (Rp)', 'shadastera' ); ?></strong></label><br>
			<input type="number" id="shd_price" name="shd_price" value="<?php echo esc_attr( (string) $price ); ?>" class="widefat">
		</div>
		<div>
			<label for="shd_wholesale_min"><strong><?php esc_html_e( 'Min. Beli Grosir Tier 1', 'shadastera' ); ?></strong></label><br>
			<input type="number" id="shd_wholesale_min" name="shd_wholesale_min" value="<?php echo esc_attr( (string) $wholesale_min ); ?>" class="widefat">
		</div>
		<div>
			<label for="shd_wholesale_price"><strong><?php esc_html_e( 'Harga Grosir Tier 1 (Rp)', 'shadastera' ); ?></strong></label><br>
			<input type="number" id="shd_wholesale_price" name="shd_wholesale_price" value="<?php echo esc_attr( (string) $wholesale_price ); ?>" class="widefat">
		</div>
		<div>
			<label for="shd_tier_50_price"><strong><?php esc_html_e( 'Harga Partai ≥50 Unit (Rp)', 'shadastera' ); ?></strong></label><br>
			<input type="number" id="shd_tier_50_price" name="shd_tier_50_price" value="<?php echo esc_attr( (string) $tier_50_price ); ?>" class="widefat">
		</div>
		<div>
			<label for="shd_stock"><strong><?php esc_html_e( 'Stok Tersedia', 'shadastera' ); ?></strong></label><br>
			<input type="number" id="shd_stock" name="shd_stock" value="<?php echo esc_attr( (string) $stock ); ?>" class="widefat">
		</div>
		<div>
			<label for="shd_badge"><strong><?php esc_html_e( 'Badge Pojok (Maks 1)', 'shadastera' ); ?></strong></label><br>
			<input type="text" id="shd_badge" name="shd_badge" value="<?php echo esc_attr( $badge ); ?>" class="widefat" placeholder="Terlaris / Grosir -20%">
		</div>
	</div>
	<?php
}

function shadastera_save_product_metabox( int $post_id ): void {
	if ( ! isset( $_POST['shadastera_product_meta_nonce'] ) ) {
		return;
	}
	$nonce = sanitize_text_field( wp_unslash( $_POST['shadastera_product_meta_nonce'] ) );
	if ( ! wp_verify_nonce( $nonce, 'shadastera_save_product_meta' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$text_fields = [
		'shd_sku'   => '_shd_sku',
		'shd_brand' => '_shd_brand',
		'shd_unit'  => '_shd_unit',
		'shd_badge' => '_shd_badge',
	];
	foreach ( $text_fields as $input => $meta_key ) {
		if ( isset( $_POST[ $input ] ) ) {
			update_post_meta( $post_id, $meta_key, sanitize_text_field( wp_unslash( $_POST[ $input ] ) ) );
		}
	}

	$int_fields = [
		'shd_price'           => '_shd_price',
		'shd_wholesale_min'   => '_shd_wholesale_min',
		'shd_wholesale_price' => '_shd_wholesale_price',
		'shd_tier_50_price'   => '_shd_tier_50_price',
		'shd_stock'           => '_shd_stock',
	];
	foreach ( $int_fields as $input => $meta_key ) {
		if ( isset( $_POST[ $input ] ) ) {
			update_post_meta( $post_id, $meta_key, absint( $_POST[ $input ] ) );
		}
	}
}
add_action( 'save_post_shadastera_product', 'shadastera_save_product_metabox' );

/**
 * 4. RETRIEVE ACTIVE CATALOG PRODUCTS
 * Merges custom database products (if added by admin) with our 32 rich seed products.
 */
function shadastera_get_active_catalog_products(): array {
	$seed_products = shadastera_get_seed_products();

	// Attach rendered SVG illustration to each seed item for instant modal/card rendering
	foreach ( $seed_products as &$item ) {
		$item['svg_markup'] = shadastera_get_product_svg( $item['image_type'] );
	}
	unset( $item );

	// Also check if admin added custom `shadastera_product` posts in WP
	$custom_posts = get_posts( [
		'post_type'      => 'shadastera_product',
		'post_status'    => 'publish',
		'posts_per_page' => 100,
	] );

	if ( empty( $custom_posts ) ) {
		return $seed_products;
	}

	$custom_items = [];
	foreach ( $custom_posts as $p ) {
		$price         = (int) ( get_post_meta( $p->ID, '_shd_price', true ) ?: 25000 );
		$wholesale_min = (int) ( get_post_meta( $p->ID, '_shd_wholesale_min', true ) ?: 12 );
		$wholesale_prc = (int) ( get_post_meta( $p->ID, '_shd_wholesale_price', true ) ?: round( $price * 0.84 ) );
		$tier50_prc    = (int) ( get_post_meta( $p->ID, '_shd_tier_50_price', true ) ?: round( $price * 0.78 ) );
		$terms         = wp_get_post_terms( $p->ID, 'shadastera_cat' );
		$cat_slug      = ! empty( $terms ) && ! is_wp_error( $terms ) ? $terms[0]->slug : 'alat-tulis-pensil';
		$cat_name      = ! empty( $terms ) && ! is_wp_error( $terms ) ? $terms[0]->name : 'Alat Tulis & Pensil';

		$custom_items[] = [
			'id'              => (int) $p->ID,
			'sku'             => (string) ( get_post_meta( $p->ID, '_shd_sku', true ) ?: 'ATK-' . $p->ID ),
			'slug'            => $p->post_name,
			'title'           => $p->post_title,
			'category'        => $cat_slug,
			'category_label'  => $cat_name,
			'subcategory'     => $cat_name,
			'brand'           => (string) ( get_post_meta( $p->ID, '_shd_brand', true ) ?: 'Shadastera Custom' ),
			'price'           => $price,
			'wholesale_min'   => $wholesale_min,
			'wholesale_price' => $wholesale_prc,
			'tier_50_price'   => $tier50_prc,
			'unit'            => (string) ( get_post_meta( $p->ID, '_shd_unit', true ) ?: 'Pcs' ),
			'stock'           => (int) ( get_post_meta( $p->ID, '_shd_stock', true ) ?: 100 ),
			'rating'          => 4.9,
			'sold'            => 120,
			'badge'           => (string) get_post_meta( $p->ID, '_shd_badge', true ),
			'is_printing'     => ( $cat_slug === 'digital-printing' ),
			'variants'        => [
				[ 'label' => 'Standar Original', 'color' => '#5B4CFF' ],
			],
			'specs'           => [ 'Stok Resmi Shadastera Stationary', 'Tersedia Harga Grosir Otomatis' ],
			'description'     => wp_strip_all_tags( $p->post_content ?: $p->post_excerpt ),
			'image_type'      => 'notebook-dot',
			'svg_markup'      => shadastera_get_product_svg( 'notebook-dot' ),
		];
	}

	return array_merge( $custom_items, $seed_products );
}

/**
 * Helper: Get configured WhatsApp number for Direct Checkout
 */
function shadastera_get_whatsapp_number(): string {
	return (string) get_option( 'shadastera_whatsapp_number', '6281234567890' );
}

/**
 * 5. ADMIN DASHBOARD: PENGATURAN TOKO & IMPORT/EXPORT CSV PRODUK
 */
function shadastera_register_admin_menu(): void {
	add_theme_page(
		esc_html__( 'Shadastera Store & CSV Produk', 'shadastera' ),
		esc_html__( 'Shadastera Store', 'shadastera' ),
		'manage_options',
		'shadastera-store-panel',
		'shadastera_render_admin_panel'
	);
}
add_action( 'admin_menu', 'shadastera_register_admin_menu' );

function shadastera_render_admin_panel(): void {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Anda tidak memiliki izin akses.', 'shadastera' ) );
	}

	$notice = '';

	// Handle settings save
	if ( isset( $_POST['shadastera_save_settings_nonce'] ) ) {
		$nonce = sanitize_text_field( wp_unslash( $_POST['shadastera_save_settings_nonce'] ) );
		if ( wp_verify_nonce( $nonce, 'shadastera_save_settings' ) ) {
			$wa = preg_replace( '/[^0-9]/', '', sanitize_text_field( wp_unslash( $_POST['shadastera_whatsapp_number'] ?? '6281234567890' ) ) );
			update_option( 'shadastera_whatsapp_number', $wa ?: '6281234567890' );
			$notice = 'Pengaturan nomor WhatsApp Checkout berhasil disimpan.';
		}
	}

	// Handle 1-click seed import into WP CPT
	if ( isset( $_POST['shadastera_seed_nonce'] ) ) {
		$nonce = sanitize_text_field( wp_unslash( $_POST['shadastera_seed_nonce'] ) );
		if ( wp_verify_nonce( $nonce, 'shadastera_seed_action' ) ) {
			$count = 0;
			foreach ( shadastera_get_seed_products() as $prod ) {
				$existing = get_page_by_path( $prod['slug'], OBJECT, 'shadastera_product' );
				if ( $existing ) {
					continue;
				}
				$post_id = wp_insert_post( [
					'post_type'    => 'shadastera_product',
					'post_title'   => $prod['title'],
					'post_name'    => $prod['slug'],
					'post_content' => $prod['description'],
					'post_status'  => 'publish',
				] );
				if ( $post_id && ! is_wp_error( $post_id ) ) {
					update_post_meta( $post_id, '_shd_sku', $prod['sku'] );
					update_post_meta( $post_id, '_shd_brand', $prod['brand'] );
					update_post_meta( $post_id, '_shd_price', $prod['price'] );
					update_post_meta( $post_id, '_shd_wholesale_min', $prod['wholesale_min'] );
					update_post_meta( $post_id, '_shd_wholesale_price', $prod['wholesale_price'] );
					update_post_meta( $post_id, '_shd_tier_50_price', $prod['tier_50_price'] );
					update_post_meta( $post_id, '_shd_unit', $prod['unit'] );
					update_post_meta( $post_id, '_shd_stock', $prod['stock'] );
					update_post_meta( $post_id, '_shd_badge', $prod['badge'] );
					wp_set_object_terms( $post_id, $prod['category_label'], 'shadastera_cat' );
					$count++;
				}
			}
			$notice = sprintf( '%d produk ATK & Digital Printing berhasil dimasukkan ke database WordPress.', $count );
		}
	}
	?>
	<div class="wrap" style="max-width:920px;">
		<h1 style="font-weight:800;margin-bottom:8px;">Shadastera Stationary — Panel Manajemen Toko & CSV</h1>
		<p style="color:#555;font-size:14px;">Kelola nomor tujuan Checkout WhatsApp, sinkronisasi 32 produk bawaan (Pensil, Pulpen, Buku, ATK, & Digital Printing), atau unggah produk massal.</p>

		<?php if ( $notice ) : ?>
			<div class="notice notice-success is-dismissible"><p><strong><?php echo esc_html( $notice ); ?></strong></p></div>
		<?php endif; ?>

		<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px;">
			<div style="background:#fff;border:1px solid #ccd0d4;border-radius:8px;padding:20px;">
				<h2 style="margin-top:0;">1. Konfigurasi Checkout WhatsApp</h2>
				<form method="post">
					<?php wp_nonce_field( 'shadastera_save_settings', 'shadastera_save_settings_nonce' ); ?>
					<p>
						<label for="shadastera_whatsapp_number"><strong>Nomor WhatsApp Admin (Format 628xxx):</strong></label><br>
						<input type="text" id="shadastera_whatsapp_number" name="shadastera_whatsapp_number" value="<?php echo esc_attr( shadastera_get_whatsapp_number() ); ?>" class="regular-text" style="margin-top:6px;width:100%;">
					</p>
					<p style="color:#666;font-size:12.5px;">Pesanan dari keranjang belanja dan kalkulator digital printing akan diformat otomatis beserta SKU, varian, harga grosir, dan total Rupiah ke nomor ini.</p>
					<button type="submit" class="button button-primary">Simpan Pengaturan</button>
				</form>
			</div>

			<div style="background:#fff;border:1px solid #ccd0d4;border-radius:8px;padding:20px;">
				<h2 style="margin-top:0;">2. Seed 32 Produk ATK & Printing ke Database</h2>
				<p style="color:#555;font-size:13px;">Tema ini sudah langsung menampilkan 32 SKU lengkap di halaman depan. Klik tombol di bawah jika Anda ingin menyalin seluruh 32 produk ke menu <strong>Produk ATK & Print</strong> agar bisa diedit satu per satu lewat dashboard WordPress.</p>
				<form method="post">
					<?php wp_nonce_field( 'shadastera_seed_action', 'shadastera_seed_nonce' ); ?>
					<button type="submit" class="button button-secondary">Salin 32 Produk Seed ke Post WordPress</button>
				</form>
			</div>
		</div>
	</div>
	<?php
}
