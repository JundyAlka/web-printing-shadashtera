<?php
/**
 * Site Header with Sticky Navbar, 5-Column Mega Sub-Menu, Mobile Drawer, Live Search & Cart Trigger
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

$categories = shadastera_get_category_groups();
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="X-Content-Type-Options" content="nosniff">
	<meta name="referrer" content="strict-origin-when-cross-origin">
	<meta name="theme-color" content="#F6F7FC">
	<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%235B4CFF'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23FFFFFF' font-family='sans-serif' font-weight='800' font-size='38'%3ES%3C/text%3E%3C/svg%3E">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'shd-dot-grid-surface' ); ?>>
<?php wp_body_open(); ?>

<!-- Top Utility & Studio Notice Bar -->
<div class="shd-topbar">
	<div class="shd-container shd-topbar__inner">
		<div class="shd-topbar__perks">
			<span class="shd-topbar__item">
				<span class="shd-topbar__dot"></span>
				<strong>WA: 0812-3456-7890</strong> &bull; halo@sadhastera.id
			</span>
			<span class="shd-topbar__item">
				Jl. WR. Supratman Utara, Purworejo &bull; <strong>Buka 06.00–20.30 WIB</strong>
			</span>
			<span class="shd-topbar__item shd-topbar__dup" aria-hidden="true">
				<span class="shd-topbar__dot"></span>
				<strong>WA: 0812-3456-7890</strong> &bull; halo@sadhastera.id
			</span>
			<span class="shd-topbar__item shd-topbar__dup" aria-hidden="true">
				Jl. WR. Supratman Utara, Purworejo &bull; <strong>Buka 06.00–20.30 WIB</strong>
			</span>
		</div>
		<div class="shd-topbar__perks">
			<a href="#kalkulator-printing" class="shd-topbar__item" data-scroll-target="kalkulator-printing">Jasa Print &amp; Fotocopy</a>
			<a href="#/produk" class="shd-topbar__item" data-nav-page="produk">Belanja Katalog</a>
		</div>
	</div>
</div>

<!-- Sticky Main Header -->
<header class="shd-header" id="shdHeader">
	<div class="shd-container shd-header__inner">
		<!-- Brand Identity -->
		<a href="#/" class="shd-brand" data-nav-page="home" aria-label="Sadhastera Stationery">
			<span class="shd-brand__mark">S</span>
			<span class="shd-brand__text">
				<span class="shd-brand__name">Sadhastera</span>
				<span class="shd-brand__tag">Stationery &amp; Percetakan</span>
			</span>
		</a>

		<!-- Primary Navigation with 5-Column Mega Sub-Menu -->
		<nav class="shd-nav" aria-label="<?php esc_attr_e( 'Navigasi Utama', 'shadastera' ); ?>">
			<div class="shd-nav__item">
				<a href="#/" class="shd-nav__link is-active" data-nav-page="home">Beranda</a>
			</div>

			<!-- Belanja (Katalog Produk) + Mega Sub-Menu on Hover -->
			<div class="shd-nav__item shd-nav__item--has-mega" id="shdMegaItem">
				<a href="#/produk" class="shd-nav__link" id="shdMegaTrigger" data-nav-page="produk" aria-expanded="false" aria-controls="shdMegaPanel">
					<span>Belanja</span>
					<svg class="shd-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<polyline points="6 9 12 15 18 9"></polyline>
					</svg>
				</a>

				<!-- 5-Column Mega Menu + 1 Quick Promo Card -->
				<div class="shd-mega" id="shdMegaPanel" role="region" aria-label="Sub-Menu Kategori Produk">
					<div class="shd-mega__inner">
						<?php foreach ( $categories as $cat ) : ?>
							<div class="shd-mega__col">
								<a href="#/produk" class="shd-mega__cat-head" data-filter-cat="<?php echo esc_attr( $cat['slug'] ); ?>">
									<span class="shd-mega__cat-icon">✦</span>
									<span><?php echo esc_html( $cat['name'] ); ?></span>
								</a>
								<ul class="shd-mega__list">
									<?php foreach ( $cat['subitems'] as $subitem ) : ?>
										<li>
											<a href="#/produk" class="shd-mega__sublink" data-filter-cat="<?php echo esc_attr( $cat['slug'] ); ?>" data-filter-sub="<?php echo esc_attr( $subitem ); ?>">
												<?php echo esc_html( $subitem ); ?>
											</a>
										</li>
									<?php endforeach; ?>
								</ul>
							</div>
						<?php endforeach; ?>

						<!-- Column 6: Fast Printing Promo Card -->
						<div class="shd-mega__promo">
							<div>
								<span class="shd-mega__promo-badge">Katalog E-Commerce Lengkap</span>
								<div class="shd-mega__promo-title">Jelajahi Semua Produk ATK &amp; Percetakan</div>
								<p class="shd-mega__promo-desc">Filter kategori, mode tabel grosir, detail produk, dan checkout langsung dalam satu tempat.</p>
							</div>
							<a href="#/produk" class="shd-btn shd-btn--primary shd-btn--sm" data-nav-page="produk">Buka Halaman Belanja →</a>
						</div>
					</div>
				</div>
			</div>

			<div class="shd-nav__item">
				<a href="#kalkulator-printing" class="shd-nav__link" data-scroll-target="kalkulator-printing">Layanan Cetak</a>
			</div>

			<div class="shd-nav__item">
				<a href="#lokasi-galeri" class="shd-nav__link" data-scroll-target="lokasi-galeri">Lokasi &amp; Galeri</a>
			</div>

			<div class="shd-nav__item">
				<a href="#/akun" class="shd-nav__link" data-nav-page="akun">Akun</a>
			</div>
		</nav>

		<!-- Debounced Live Search with Autocomplete -->
		<div class="shd-header__search" role="search">
			<div class="shd-search-input-wrap">
				<svg class="shd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
				<input
					type="search"
					id="shdGlobalSearch"
					class="shd-search-input"
					placeholder="Cari pensil 2B, kertas HVS, fotocopy..."
					autocomplete="off"
					aria-label="Cari produk ATK atau layanan cetak"
				>
				<span class="shd-search-kbd">/</span>
			</div>
			<div class="shd-search-suggest" id="shdSearchSuggest" role="listbox" aria-label="Saran pencarian produk"></div>
		</div>

		<!-- Cart Drawer Trigger & Mobile Menu Button -->
		<div class="shd-header__actions">
			<button type="button" class="shd-cart-trigger" id="shdCartOpenBtn" aria-label="Buka keranjang belanja">
				<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="9" cy="21" r="1"></circle>
					<circle cx="20" cy="21" r="1"></circle>
					<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
				</svg>
				<span class="shd-cart-trigger__label">Keranjang</span>
				<span class="shd-cart-badge" id="shdCartCountBadge">0</span>
			</button>

			<button type="button" class="shd-mobile-toggle" id="shdMobileMenuBtn" aria-label="Buka menu navigasi">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<line x1="3" y1="6" x2="21" y2="6"></line>
					<line x1="3" y1="12" x2="21" y2="12"></line>
					<line x1="3" y1="18" x2="21" y2="18"></line>
				</svg>
			</button>
		</div>
	</div>
</header>

<!-- Mobile Navigation Drawer -->
<div class="shd-mobile-nav-backdrop" id="shdMobileNavBackdrop">
	<nav class="shd-mobile-nav" aria-label="Menu Mobile">
		<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid var(--shd-border);margin-bottom:6px;">
			<span style="font-family:var(--shd-font-display);font-weight:800;font-size:17px;">Sadhastera</span>
			<button type="button" class="shd-modal__close" id="shdMobileNavCloseBtn" style="position:static;margin:0;" aria-label="Tutup menu">✕</button>
		</div>
		<div class="shd-mobile-nav-search">
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
			<input type="search" id="shdMobileDrawerSearch" placeholder="Cari produk ATK / cetak..." aria-label="Cari produk di menu mobile">
		</div>
		<a href="#/" class="shd-mobile-nav__link is-active" data-nav-page="home">Beranda</a>
		<a href="#/produk" class="shd-mobile-nav__link" data-nav-page="produk">Belanja (Katalog Produk)</a>
		<a href="#/checkout" class="shd-mobile-nav__link" data-nav-page="checkout">Checkout Pesanan</a>
		<a href="#/akun" class="shd-mobile-nav__link" data-nav-page="akun">Akun &amp; Riwayat</a>
		<a href="#kalkulator-printing" class="shd-mobile-nav__link" data-scroll-target="kalkulator-printing">Layanan Cetak &amp; Fotocopy</a>
		<a href="#lokasi-galeri" class="shd-mobile-nav__link" data-scroll-target="lokasi-galeri">Galeri Toko &amp; Lokasi</a>
	</nav>
</div>
