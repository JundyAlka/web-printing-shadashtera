<?php
/**
 * Front Page Template — Shadastera Stationary Brand Landing Page + Products Sub-Page
 *
 * View 1 (`#shdPageHome`):
 * - Hero Banner with Studio Product Showcase Photo + Rotating Stamp + Customer Social Proof
 * - 4-Column Trust & Service Perks Strip
 * - About / Reason To Partner With Us (Studio Collage + 12+ Years Experience)
 * - 4 Numbered Solutions Showcase (01–04)
 * - Tilted Marquee Ribbon
 * - Curved Obsidian Dark Section: 3-Step Workflow + Dark Studio Print Photo + Interactive Price Calculator
 * - Curated Landing Page Product Showcase (9 Products in 3-Column Grid + CTA to Full Catalog)
 * - Testimonials (with Watermark) & Partner Brands
 * - Business & Procurement Plans
 *
 * View 2 (`#shdPageProducts`):
 * - Dedicated E-Commerce Sub-Page (`#/produk`) with Category Strip, Sticky Toolbar, Sidebar Filters, Multi-Row Grid / Compact Grosir Table, and Numbered Pagination.
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

get_header();

$categories   = shadastera_get_category_groups();
$all_products = shadastera_get_active_catalog_products();
$asset_img    = SHADASTERA_URI . '/assets/images';
?>

<main id="primary" class="shd-main">
	<!-- =====================================================================
	     VIEW 1: LANDING PAGE (BERANDA)
	     ===================================================================== -->
	<div id="shdPageHome" class="shd-page-view">
		<!-- 1. HERO SECTION WITH STUDIO PRODUCT PHOTOGRAPHY -->
		<section class="shd-hero shd-living-canvas">
			<div class="shd-aura-mesh" aria-hidden="true">
				<div class="shd-aura-blob shd-aura-blob--mint"></div>
				<div class="shd-aura-blob shd-aura-blob--lavender"></div>
			</div>

			<div class="shd-floaters-layer" aria-hidden="true">
				<svg class="shd-floater shd-floater--1" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M44 10L54 20L22 52L10 54L12 42L44 10Z"/><path d="M38 16L48 26"/></svg>
				<svg class="shd-floater shd-floater--2" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M42 22L24 40C20 44 14 44 10 40C6 36 6 30 10 26L32 4C38 -2 48 -2 54 4C60 10 60 20 54 26L30 50"/></svg>
				<svg class="shd-floater shd-floater--3" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="8,56 56,56 8,8"/><polygon points="16,48 38,48 16,26"/></svg>
				<svg class="shd-floater shd-floater--4" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 12H52V40L40 52H12V12Z"/><path d="M40 52V40H52"/></svg>
				<svg class="shd-floater shd-floater--5" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="32" cy="32" r="14"/><line x1="32" y1="6" x2="32" y2="58"/><line x1="6" y1="32" x2="58" y2="32"/></svg>
				<svg class="shd-floater shd-floater--6" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="14,28 50,28 56,52 8,52"/><path d="M24 28V14C24 10 40 10 40 14V28"/></svg>
			</div>

			<div class="shd-container">
				<div class="shd-hero__grid">
					<!-- Left Editorial Copy & CTAs -->
					<div class="shd-hero__copy">
						<div class="shd-hero__pill">
							<span class="shd-hero__pill-dot"></span>
							<span>Sadhastera Stationery &bull; ATK &amp; Jasa Percetakan Purworejo</span>
						</div>

						<h1 class="shd-hero__title">
							Alat Tulis Lengkap &amp; <span class="shd-accent-word">Jasa Percetakan</span> Terpercaya.
						</h1>

						<p class="shd-hero__desc">
							Sadhastera Stationery melayani kebutuhan alat tulis sekolah, perlengkapan kantor, kertas, hingga jasa fotokopi, print, dan percetakan dokumen di Purworejo secara cepat dan rapi.
						</p>

						<div class="shd-hero__ctas">
							<a href="#/produk" class="shd-btn shd-btn--primary" data-nav-page="produk">
								<span>Belanja Sekarang</span>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
							</a>
							<a href="https://wa.me/6281234567890?text=Halo%20Admin%20Sadhastera%20Stationery%2C%20saya%20ingin%20bertanya%20produk%20ATK%20%2F%20jasa%20percetakan." target="_blank" rel="noopener noreferrer" class="shd-btn shd-btn--secondary">
								<span>Hubungi via WhatsApp</span>
							</a>
						</div>

						<!-- Customer Social Proof Row -->
						<div class="shd-hero__proof">
							<div class="shd-avatar-stack" aria-hidden="true">
								<span class="shd-avatar-stack__item" style="background:#5B4CFF;">S</span>
								<span class="shd-avatar-stack__item" style="background:#10B981;">R</span>
								<span class="shd-avatar-stack__item" style="background:#F59E0B;">A</span>
								<span class="shd-avatar-stack__item" style="background:#17181E;">D</span>
							</div>
							<div class="shd-hero__proof-text">
								<strong>+10.000 Pelanggan &amp; Instansi Puas</strong>
								<div>★★★★★ 4.9/5 Rating Kualitas Produk &amp; Cetak</div>
							</div>
						</div>
					</div>

					<!-- Right Studio Hero Product Photo + Rotating Stamp -->
					<div class="shd-hero__stage">
						<div class="shd-rotating-stamp" aria-hidden="true">
							<svg class="shd-rotating-stamp__svg" viewBox="0 0 120 120">
								<defs>
									<path id="shdStampCirclePath" d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"/>
								</defs>
								<text fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="800" letter-spacing="1.8">
									<textPath href="#shdStampCirclePath">SADHASTERA • STATIONERY &amp; PRINT •</textPath>
								</text>
							</svg>
							<span class="shd-rotating-stamp__center">
								<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
							</span>
						</div>

						<div class="shd-hero-showcase">
							<div class="shd-hero-showcase__top-tag">Koleksi Terbaru &bull; Cetak &amp; Alat Tulis</div>
							<div class="shd-hero-showcase__frame">
								<img
									src="<?php echo esc_url( $asset_img . '/hero-showcase.jpg' ); ?>"
									alt="Koleksi Katalog Cetak, Notebook Dot-Grid 100gsm, dan Pena Presisi Shadastera Stationary"
									class="shd-hero-showcase__img"
								>
							</div>
							<div class="shd-hero-showcase__float-pill">
								<span class="shd-hero-showcase__pill-icon">
									<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
								</span>
								<div>
									<div class="shd-hero-showcase__pill-title">Presisi 2400 DPI &bull; Kertas 100gsm</div>
									<div class="shd-hero-showcase__pill-sub">Siap kirim satuan maupun pengadaan kantor</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- 2. 4-COLUMN SERVICE PERKS STRIP -->
		<section class="shd-perks-strip" aria-label="Keunggulan Layanan">
			<div class="shd-container">
				<div class="shd-perks-grid">
					<div class="shd-perk-item">
						<span class="shd-perk-item__icon">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
						</span>
						<div>
							<div class="shd-perk-item__title">Pengiriman Seluruh Indonesia</div>
							<div class="shd-perk-item__desc">Packing kardus tebal &amp; pelindung sudut aman</div>
						</div>
					</div>
					<div class="shd-perk-item">
						<span class="shd-perk-item__icon">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
						</span>
						<div>
							<div class="shd-perk-item__title">Garansi Kualitas 100%</div>
							<div class="shd-perk-item__desc">Produk original &amp; cetak ulang gratis bila cacat</div>
						</div>
					</div>
					<div class="shd-perk-item">
						<span class="shd-perk-item__icon">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
						</span>
						<div>
							<div class="shd-perk-item__title">Konsultasi Desain Gratis</div>
							<div class="shd-perk-item__desc">Pengecekan file bleed &amp; resolusi sebelum produksi</div>
						</div>
					</div>
					<div class="shd-perk-item">
						<span class="shd-perk-item__icon">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 18V6"></path></svg>
						</span>
						<div>
							<div class="shd-perk-item__title">Harga Grosir Transparan</div>
							<div class="shd-perk-item__desc">Diskon otomatis langsung saat beli ≥12 unit</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- 3. ABOUT / WHY CHOOSE US SECTION -->
		<section class="shd-about-section" id="tentang-kami">
			<div class="shd-container">
				<div class="shd-about-grid">
					<div class="shd-about-media">
						<div class="shd-about-photo-card">
							<img
								src="<?php echo esc_url( $asset_img . '/about-collage-1.jpg' ); ?>"
								alt="Studio kemasan custom, sticky notes pastel, dan perlengkapan alat tulis Shadastera"
							>
						</div>
						<div class="shd-about-exp-badge">
							<div class="shd-about-exp-badge__num">2019</div>
							<div class="shd-about-exp-badge__text">
								<strong>2 Lokasi Toko • 6 Staf</strong>
								Melayani Purworejo &amp; Sekitarnya
							</div>
						</div>
					</div>

					<div class="shd-about-copy">
						<span class="shd-eyebrow">Tentang Sadhastera Stationery</span>
						<h2>Mitra Kebutuhan Tulis, Kantor &amp; Percetakan di Purworejo.</h2>
						<p>
							Berkembang sejak sekitar tahun 2019 di wilayah Purworejo di bawah kepemilikan <strong>Bapak Cahyana</strong> dan operasional bersama <strong>Nora Ritati</strong>, Sadhastera Stationery hadir dengan 2 lokasi toko untuk melayani pelajar, mahasiswa, guru, pegawai kantor, hingga masyarakat umum.
						</p>

						<div class="shd-about-points">
							<div class="shd-about-point">
								<span class="shd-about-point__icon">✓</span>
								<div>
									<div class="shd-about-point__title">Katalog Lengkap ATK, Sekolah &amp; Kertas</div>
									<p class="shd-about-point__desc">Tersedia produk resmi Faber-Castell, Kokuyo, Joyko, Kenko, kertas HVS hingga perlengkapan administrasi.</p>
								</div>
							</div>
							<div class="shd-about-point">
								<span class="shd-about-point__icon">✓</span>
								<div>
									<div class="shd-about-point__title">Jasa Fotokopi, Print &amp; Percetakan Dokumen</div>
									<p class="shd-about-point__desc">Melayani cetak dokumen, jilid, stiker vinyl, brosur, kartu nama, hingga kebutuhan pendukung sekolah &amp; kantor.</p>
								</div>
							</div>
							<div class="shd-about-point">
								<span class="shd-about-point__icon">✓</span>
								<div>
									<div class="shd-about-point__title">Pemesanan Online Terstruktur &amp; Dukungan WhatsApp</div>
									<p class="shd-about-point__desc">Telusuri stok &amp; harga secara mandiri, pesan lewat Keranjang &amp; Checkout, atau tanya langsung lewat WhatsApp.</p>
								</div>
							</div>
						</div>

						<a href="#/produk" class="shd-btn shd-btn--primary" data-nav-page="produk">Belanja Katalog Produk →</a>
					</div>
				</div>
			</div>
		</section>

		<!-- 4. ONE-STOP CUSTOM SOLUTIONS (01 - 04 CARDS) -->
		<section class="shd-solutions-section" aria-label="Solusi Kategori Unggulan">
			<div class="shd-container">
				<div class="shd-section-head">
					<span class="shd-eyebrow">Solusi Satu Tempat</span>
					<h2>Kategori Utama Alat Tulis &amp; <span class="shd-accent-word">Custom Print</span></h2>
					<p>Pilih kategori kebutuhan Anda untuk langsung menelusuri koleksi lengkap di halaman katalog.</p>
				</div>

				<div class="shd-solutions-grid">
					<button type="button" class="shd-solution-card" data-filter-cat="alat-tulis-pensil">
						<div class="shd-solution-card__visual" style="background:#EEF2FF;">
							<span class="shd-solution-card__num">01</span>
							<svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
								<circle cx="250" cy="50" r="60" fill="#5B4CFF" fill-opacity="0.12"/>
								<g transform="translate(160,120) rotate(-26) translate(-160,-120)">
									<rect x="122" y="34" width="22" height="160" rx="4" fill="#17181E"/>
									<rect x="122" y="156" width="22" height="20" fill="#5B4CFF"/>
									<polygon points="122,194 144,194 133,222" fill="#FDE68A"/>
									<polygon points="130,213 136,213 133,222" fill="#17181E"/>
									<rect x="160" y="48" width="20" height="150" rx="5" fill="#FFFFFF" stroke="#5B4CFF" stroke-width="2.5"/>
									<rect x="160" y="48" width="20" height="32" rx="4" fill="#6EE7B7"/>
								</g>
							</svg>
						</div>
						<div class="shd-solution-card__title">Alat Tulis &amp; Pena Presisi</div>
						<div class="shd-solution-card__desc">Pensil 2B ujian, mekanik metal grip, pulpen gel quick-dry &amp; spidol kantor.</div>
						<span class="shd-solution-card__cta">Buka Kategori →</span>
					</button>

					<button type="button" class="shd-solution-card" data-filter-cat="buku-kertas">
						<div class="shd-solution-card__visual" style="background:#ECFDF5;">
							<span class="shd-solution-card__num">02</span>
							<svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
								<circle cx="70" cy="190" r="65" fill="#10B981" fill-opacity="0.14"/>
								<rect x="106" y="38" width="124" height="162" rx="10" fill="#6EE7B7" fill-opacity="0.45" transform="rotate(6 168 119)"/>
								<rect x="92" y="38" width="126" height="164" rx="10" fill="#5B4CFF"/>
								<rect x="116" y="58" width="84" height="110" rx="6" fill="#FFFFFF"/>
								<line x1="128" y1="92" x2="184" y2="92" stroke="#5B4CFF" stroke-width="3" stroke-linecap="round"/>
								<line x1="128" y1="110" x2="170" y2="110" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
							</svg>
						</div>
						<div class="shd-solution-card__title">Notebook &amp; Kertas Premium</div>
						<div class="shd-solution-card__desc">Notebook dot-grid 100gsm, binder B5, sticky notes pastel, HVS &amp; art paper.</div>
						<span class="shd-solution-card__cta">Buka Kategori →</span>
					</button>

					<button type="button" class="shd-solution-card" data-filter-cat="perlengkapan-kantor">
						<div class="shd-solution-card__visual" style="background:#F8FAFC;">
							<span class="shd-solution-card__num">03</span>
							<svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
								<circle cx="245" cy="180" r="64" fill="#A5B4FC" fill-opacity="0.22"/>
								<rect x="78" y="54" width="164" height="132" rx="14" fill="#FFFFFF" stroke="#17181E" stroke-width="2.5"/>
								<rect x="78" y="54" width="164" height="36" rx="12" fill="#17181E"/>
								<circle cx="102" cy="72" r="5" fill="#6EE7B7"/>
								<rect x="102" y="108" width="52" height="54" rx="8" fill="#EEF0FF" stroke="#5B4CFF" stroke-width="2"/>
								<rect x="166" y="108" width="50" height="22" rx="6" fill="#5B4CFF"/>
								<rect x="166" y="140" width="50" height="22" rx="6" fill="#E2E8F0"/>
							</svg>
						</div>
						<div class="shd-solution-card__title">Perlengkapan Kantor</div>
						<div class="shd-solution-card__desc">Map clear holder, binder clip baja, stapler heavy-duty &amp; desk organizer.</div>
						<span class="shd-solution-card__cta">Buka Kategori →</span>
					</button>

					<button type="button" class="shd-solution-card" data-filter-cat="digital-printing">
						<div class="shd-solution-card__visual" style="background:#F5F3FF;">
							<span class="shd-solution-card__num">04</span>
							<svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
								<circle cx="70" cy="60" r="56" fill="#5B4CFF" fill-opacity="0.14"/>
								<rect x="86" y="42" width="148" height="156" rx="12" fill="#FFFFFF" stroke="#5B4CFF" stroke-width="2.5"/>
								<rect x="106" y="60" width="22" height="6" rx="3" fill="#06B6D4"/>
								<rect x="132" y="60" width="22" height="6" rx="3" fill="#EC4899"/>
								<rect x="158" y="60" width="22" height="6" rx="3" fill="#FACC15"/>
								<rect x="106" y="80" width="108" height="56" rx="8" fill="#5B4CFF"/>
								<circle cx="212" cy="172" r="28" fill="#6EE7B7" stroke="#FFFFFF" stroke-width="4"/>
								<path d="M203 172L210 179L222 165" stroke="#17181E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
							</svg>
						</div>
						<div class="shd-solution-card__title">Custom Print &amp; Kemasan</div>
						<div class="shd-solution-card__desc">Stiker vinyl A3+, brosur art paper, kartu nama doff &amp; softbox kemasan.</div>
						<span class="shd-solution-card__cta">Buka Kategori →</span>
					</button>
				</div>
			</div>
		</section>

		<!-- TILTED MARQUEE RIBBON (-1.5deg) -->
		<div class="shd-marquee-wrap" aria-label="Sorotan Produk dan Layanan">
			<div class="shd-marquee">
				<div class="shd-marquee__track">
					<span class="shd-marquee__item">ALAT TULIS PRESISI <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">NOTEBOOK DOT-GRID 100GSM <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">STIKER VINYL A3+ ANTI-AIR <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">KEMASAN SOFTBOX UMKM <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">KARTU NAMA &amp; BROSUR 2400 DPI <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">HARGA GROSIR OTOMATIS MULAI 12 PCS <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">ALAT TULIS PRESISI <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">NOTEBOOK DOT-GRID 100GSM <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">STIKER VINYL A3+ ANTI-AIR <span class="shd-marquee__sep">✦</span></span>
					<span class="shd-marquee__item">KEMASAN SOFTBOX UMKM <span class="shd-marquee__sep">✦</span></span>
				</div>
			</div>
		</div>

		<!-- 5. CURVED OBSIDIAN DARK SECTION: 3 STEPS + STUDIO PRINT SHOWCASE + CALCULATOR -->
		<div class="shd-wave-divider" aria-hidden="true">
			<svg viewBox="0 0 1440 70" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M0 70L1440 70L1440 24C1220 -8 980 62 720 34C460 6 220 -12 0 28L0 70Z" fill="#17181E"/>
			</svg>
		</div>

		<section class="shd-dark-section" id="kalkulator-printing">
			<div class="shd-container">
				<!-- Part A: 3-Step Workflow + Dark Studio Print Photography -->
				<div class="shd-dark-steps-wrap">
					<div class="shd-dark-steps-grid">
						<div>
							<span class="shd-eyebrow" style="background:rgba(91,76,255,0.22);color:var(--shd-mint);">Alur Kerja Studio</span>
							<h2 class="shd-printing-copy__title">
								Pesan Alat Tulis &amp; Cetak Custom dalam 3 Langkah Mudah.
							</h2>
							<p class="shd-printing-copy__desc" style="margin-bottom:0;">
								Dari pemilihan spesifikasi bahan hingga pengecekan file desain sebelum cetak, seluruh proses dibuat ringkas dan transparan untuk kebutuhan individu maupun perusahaan.
							</p>
						</div>
						<div class="shd-dark-photo-frame">
							<img
								src="<?php echo esc_url( $asset_img . '/dark-print-showcase.jpg' ); ?>"
								alt="Hasil cetak brosur lipat, flyer art paper, dan kartu nama laminasi doff Shadastera"
							>
						</div>
					</div>

					<div class="shd-steps-row">
						<div class="shd-step-card">
							<span class="shd-step-card__icon">01</span>
							<div>
								<div class="shd-step-card__title">Pilih Produk atau Media Cetak</div>
								<p class="shd-step-card__desc">Tentukan alat tulis pilihan atau jenis produk cetak (stiker, brosur, kartu nama, softbox) beserta finishing-nya.</p>
							</div>
						</div>
						<div class="shd-step-card">
							<span class="shd-step-card__icon">02</span>
							<div>
								<div class="shd-step-card__title">Atur Kuantitas &amp; File Desain</div>
								<p class="shd-step-card__desc">Dapatkan potongan harga grosir otomatis atau lampirkan file PDF/PNG Anda langsung pada kalkulator.</p>
							</div>
						</div>
						<div class="shd-step-card">
							<span class="shd-step-card__icon">03</span>
							<div>
								<div class="shd-step-card__title">Produksi &amp; Kirim Aman</div>
								<p class="shd-step-card__desc">Tim QC kami memeriksa warna dan kerapian potong sebelum dikirim cepat ke alamat Anda.</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Part B: Interactive Studio Printing Calculator -->
				<div class="shd-printing-grid">
					<div class="shd-printing-copy">
						<h2 class="shd-printing-copy__title">
							Siap Cetak Bisnis &amp; Hemat Hingga 30% di Tier Grosir?
						</h2>
						<p class="shd-printing-copy__desc">
							Simulasikan estimasi harga cetak custom secara real-time, lampirkan file desain Anda, dan langsung masukkan ke keranjang belanja.
						</p>

						<div class="shd-print-specs-list">
							<div class="shd-print-spec-card">
								<div class="shd-print-spec-card__title">Stiker Vinyl A3+ Anti-Air</div>
								<p class="shd-print-spec-card__desc">Tahan air &amp; minyak, termasuk potong kiss-cut atau die-cut presisi Graphtec.</p>
							</div>
							<div class="shd-print-spec-card">
								<div class="shd-print-spec-card__title">Brosur &amp; Katalog Art Paper</div>
								<p class="shd-print-spec-card__desc">Art Paper 150gsm kilap dua sisi dengan opsi lipat dua atau lipat tiga.</p>
							</div>
							<div class="shd-print-spec-card">
								<div class="shd-print-spec-card__title">Kartu Nama &amp; Softbox 310gsm</div>
								<p class="shd-print-spec-card__desc">Laminasi doff sehalus beludru, sudut rounded, dan Ivory food-grade.</p>
							</div>
							<div class="shd-print-spec-card">
								<div class="shd-print-spec-card__title">Mug &amp; Lanyard Merchandise</div>
								<p class="shd-print-spec-card__desc">Mug keramik SNI dengan box satuan dan lanyard tisu 2cm full-print.</p>
							</div>
						</div>
					</div>

					<div class="shd-calc-card">
						<div class="shd-calc-card__head">
							<h3 class="shd-calc-card__title">Kalkulator Harga Cetak &amp; Upload Desain</h3>
							<span style="font-size:12px;color:var(--shd-mint);font-weight:600;">Harga Grosir Otomatis</span>
						</div>

						<form class="shd-calc-form" id="shdPrintCalcForm" onsubmit="return false;">
							<div class="shd-calc-row">
								<div class="shd-calc-field">
									<label for="shdPrintProduct">Jenis Produk Cetak</label>
									<select id="shdPrintProduct">
										<option value="501" data-base="14500" data-wmin="25" data-wprice="10500" data-t50="8500" data-unit="Lembar A3+">Stiker Vinyl A3+ + Cutting</option>
										<option value="502" data-base="185000" data-wmin="4" data-wprice="155000" data-t50="138000" data-unit="Paket (500 Lbr)">Brosur A5 Art Paper 150gsm</option>
										<option value="503" data-base="38000" data-wmin="10" data-wprice="29500" data-t50="26000" data-unit="Box (100 Kartu)">Kartu Nama 260gsm + Box</option>
										<option value="504" data-base="2800" data-wmin="100" data-wprice="2150" data-t50="1850" data-unit="Pcs Softbox">Packaging Softbox Ivory 310gsm</option>
										<option value="505" data-base="26000" data-wmin="24" data-wprice="19500" data-t50="17200" data-unit="Pcs + Box">Mug Keramik Custom SNI</option>
										<option value="506" data-base="15000" data-wmin="20" data-wprice="11000" data-t50="9200" data-unit="Pcs Lanyard">Lanyard Tisu 2cm + Stopper</option>
									</select>
								</div>

								<div class="shd-calc-field">
									<label for="shdPrintFinishing">Bahan &amp; Finishing</label>
									<select id="shdPrintFinishing">
										<option value="0">Standar (Vinyl White + Kiss-Cut)</option>
										<option value="2000">+ Laminasi Doff Halus (+Rp2.000/unit)</option>
										<option value="2000">+ Laminasi Glossy Kilap (+Rp2.000/unit)</option>
										<option value="3500">+ Die-Cut Putus Satuan (+Rp3.500/unit)</option>
									</select>
								</div>
							</div>

							<div class="shd-calc-row">
								<div class="shd-calc-field">
									<label for="shdPrintQty">Jumlah Pesanan (Kuantitas)</label>
									<input type="number" id="shdPrintQty" value="30" min="1" max="10000">
								</div>

								<div class="shd-calc-field">
									<label for="shdPrintNotes">Ukuran Potong / Catatan Custom</label>
									<input type="text" id="shdPrintNotes" placeholder="Misal: Bulat diameter 5cm, laminasi doff">
								</div>
							</div>

							<div class="shd-calc-field">
								<label for="shdPrintFileInput">Lampiran File Desain (PDF, PNG, AI, CDR)</label>
								<label class="shd-calc-upload" for="shdPrintFileInput">
									<input type="file" id="shdPrintFileInput" accept=".pdf,.png,.jpg,.jpeg,.ai,.eps,.cdr,.zip" style="display:none;">
									<div id="shdPrintFileName" style="font-size:13px;color:var(--shd-obsidian-text);font-weight:600;">
										Klik untuk memilih file desain siap cetak (PDF / PNG High-Res)
									</div>
									<div style="font-size:11.5px;color:var(--shd-obsidian-muted);margin-top:4px;">
										Nama file akan otomatis dicantumkan pada rincian keranjang &amp; WhatsApp
									</div>
								</label>
							</div>

							<div class="shd-calc-summary">
								<div>
									<div style="font-size:12px;color:var(--shd-obsidian-muted);" id="shdCalcTierBadge">Harga Grosir Aktif</div>
									<div class="shd-calc-summary__price" id="shdCalcTotalOutput">Rp315.000</div>
									<div class="shd-calc-summary__unit" id="shdCalcUnitOutput">Rp10.500 / Lembar A3+</div>
								</div>

								<button type="button" class="shd-btn shd-btn--primary" id="shdCalcAddToCartBtn">
									<span>+ Masukkan Keranjang Cetak</span>
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>

		<div class="shd-wave-divider" aria-hidden="true" style="background-color:var(--shd-bg-paper);">
			<svg viewBox="0 0 1440 70" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M0 0L1440 0L1440 42C1180 74 920 12 680 38C420 64 210 52 0 18L0 0Z" fill="#17181E"/>
			</svg>
		</div>

		<!-- 6. LANDING PAGE CURATED SHOWCASE (8 PRODUCTS IN 4-COLUMN GRID) -->
		<section class="shd-featured-section" id="produk-pilihan">
			<div class="shd-container">
				<div class="shd-section-head">
					<span class="shd-eyebrow">Produk Pilihan</span>
					<h2>Produk Terbaik Siap Untuk <span class="shd-accent-word">Kebutuhan Anda</span></h2>
					<p>Pilihan 8 produk unggulan alat tulis, buku catatan, perlengkapan kantor, dan cetak custom dengan harga grosir transparan.</p>
				</div>

				<div class="shd-featured-tabs" role="tablist" aria-label="Filter Produk Pilihan">
					<button type="button" class="shd-featured-tab is-active" data-featured-cat="all">Semua Pilihan (8)</button>
					<button type="button" class="shd-featured-tab" data-featured-cat="alat-tulis-pensil">Alat Tulis</button>
					<button type="button" class="shd-featured-tab" data-featured-cat="buku-kertas">Buku &amp; Kertas</button>
					<button type="button" class="shd-featured-tab" data-featured-cat="perlengkapan-kantor">Perlengkapan Kantor</button>
					<button type="button" class="shd-featured-tab" data-featured-cat="digital-printing">Digital Printing</button>
				</div>

				<div class="shd-featured-grid" id="shdFeaturedGrid">
					<!-- Hydrated with 8 curated products in 4-column grid by main.js -->
				</div>

				<div class="shd-featured-cta-wrap">
					<div>
						<div style="font-family:var(--shd-font-display);font-weight:800;font-size:19px;margin-bottom:4px;">
							Mencari Lebih Banyak Varian &amp; Perlengkapan Lainnya?
						</div>
						<div style="font-size:14px;color:var(--shd-text-secondary);">
							Buka halaman katalog lengkap kami dengan filter merk, rentang harga, mode tabel grosir, dan pencarian SKU instan.
						</div>
					</div>
					<a href="#/produk" class="shd-btn shd-btn--primary" data-nav-page="produk">
						<span>Lihat Semua Produk Lengkap (<?php echo count( $all_products ); ?> SKU) →</span>
					</a>
				</div>
			</div>
		</section>

		<!-- 7. TESTIMONIALS SLIDESHOW & BRAND PARTNERS -->
		<section class="shd-testimonials-section" aria-label="Testimoni Pelanggan">
			<div class="shd-container">
				<div class="shd-watermark-text" aria-hidden="true">TESTIMONIALS</div>
				<div class="shd-testimonials-marquee">
					<div class="shd-testimonials-track">
						<article class="shd-testimonial-card">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Pengadaan ATK bulanan kantor jadi jauh lebih cepat. Bisa cek harga grosir dan stok secara mandiri lalu lanjut checkout tanpa nunggu balas chat.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar">R</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Rina Kusuma</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Pegawai Kantor, Purworejo</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Buka dari jam 06.00 pagi sangat menolong saat anak sekolah butuh alat tulis mendadak atau fotocopy tugas sebelum berangkat.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#ECFDF5;color:#059669;">B</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Bagas Pratama</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Wali Murid, Cangkrep Lor</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Print tugas kuliah, kertas HVS, dan notebook dot-grid lengkap banget di Sadhastera Stationery. Harganya ramah untuk mahasiswa.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#FEF3C7;color:#B45309;">N</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Nadia Larasati</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Mahasiswa, Purworejo</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Setiap tahun ajaran baru kami pesan pensil 2B, binder, dan kebutuhan administrasi sekolah di sini. Lengkap, rapi, dan admin responsif.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#F3E8FF;color:#6D28D9;">D</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Dimas Hartono</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Guru &amp; Koordinator Sekolah</div>
								</div>
							</div>
						</article>

						<!-- Duplicate track for seamless horizontal slideshow loop -->
						<article class="shd-testimonial-card" aria-hidden="true">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Pengadaan ATK bulanan kantor jadi jauh lebih cepat. Bisa cek harga grosir dan stok secara mandiri lalu lanjut checkout tanpa nunggu balas chat.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar">R</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Rina Kusuma</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Pegawai Kantor, Purworejo</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card" aria-hidden="true">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Buka dari jam 06.00 pagi sangat menolong saat anak sekolah butuh alat tulis mendadak atau fotocopy tugas sebelum berangkat.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#ECFDF5;color:#059669;">B</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Bagas Pratama</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Wali Murid, Cangkrep Lor</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card" aria-hidden="true">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Print tugas kuliah, kertas HVS, dan notebook dot-grid lengkap banget di Sadhastera Stationery. Harganya ramah untuk mahasiswa.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#FEF3C7;color:#B45309;">N</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Nadia Larasati</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Mahasiswa, Purworejo</div>
								</div>
							</div>
						</article>

						<article class="shd-testimonial-card" aria-hidden="true">
							<div class="shd-testimonial-stars">★★★★★</div>
							<p class="shd-testimonial-quote">“Setiap tahun ajaran baru kami pesan pensil 2B, binder, dan kebutuhan administrasi sekolah di sini. Lengkap, rapi, dan admin responsif.”</p>
							<div class="shd-testimonial-author">
								<span class="shd-testimonial-avatar" style="background:#F3E8FF;color:#6D28D9;">D</span>
								<div>
									<div style="font-weight:700;font-size:13.5px;">Dimas Hartono</div>
									<div style="font-size:12px;color:var(--shd-text-muted);">Guru &amp; Koordinator Sekolah</div>
								</div>
							</div>
						</article>
					</div>
				</div>

				<div class="shd-partners-strip" aria-label="Brand Resmi Tersedia">
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L4 7v10l8 5 8-5V7l-8-5z"/><path d="M9 12l2 2 4-4"/></svg>
						<span>FABER-CASTELL</span>
					</span>
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 8v8M15 8l-4 4 4 4"/></svg>
						<span>KOKUYO</span>
					</span>
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M14 8v6a2 2 0 0 1-4 0"/></svg>
						<span>JOYKO</span>
					</span>
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 21 8 21 16 12 21 3 16 3 8"/><line x1="9" y1="8" x2="9" y2="16"/><polyline points="15 8 10 12 15 16"/></svg>
						<span>KENKO</span>
					</span>
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="15" r="5"/><circle cx="12" cy="7" r="3.5"/></svg>
						<span>SNOWMAN</span>
					</span>
					<span class="shd-partner-chip">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="8"/></svg>
						<span>KONICA MINOLTA</span>
					</span>
				</div>
			</div>
		</section>

		<!-- 8. GALERI STUDIO & PETA LOKASI TOKO (CREATIVE BENTO) -->
		<section class="shd-location-section" id="lokasi-galeri">
			<div class="shd-container">
				<div class="shd-location-header">
					<div>
						<span class="shd-eyebrow">Kunjungi Showroom &amp; Studio</span>
						<h2>Galeri Ruang Kerja &amp; <span class="shd-accent-word">Lokasi Toko Kami</span></h2>
					</div>
					<p>
						Ingin melihat langsung tekstur kertas 100gsm, mencoba pena, atau konsultasi cetak kemasan secara tatap muka? Kunjungi flagship studio kami.
					</p>
				</div>

				<div class="shd-location-bento">
					<!-- Left: Asymmetric 3-Photo Studio Gallery Mosaic (Click to Lightbox) -->
					<div class="shd-gallery-mosaic">
						<div
							class="shd-gallery-tile shd-gallery-tile--hero"
							role="button"
							tabindex="0"
							data-gallery-img="<?php echo esc_url( $asset_img . '/store-interior.jpg' ); ?>"
							data-gallery-title="Showroom Utama Shadastera Stationary"
							data-gallery-desc="Area display alat tulis, meja uji coba pena &amp; kertas, serta layanan konsultasi pengadaan kantor."
						>
							<span class="shd-gallery-tile__tag">Showroom &amp; Display ATK</span>
							<img src="<?php echo esc_url( $asset_img . '/store-interior.jpg' ); ?>" alt="Interior Showroom Shadastera Stationary dengan rak display notebook dan alat tulis">
							<div class="shd-gallery-tile__scrim">
								<div>
									<div class="shd-gallery-tile__title">Ruang Display &amp; Uji Coba Produk</div>
									<div class="shd-gallery-tile__sub">Coba langsung kenyamanan grip pensil, pulpen gel, &amp; kertas notebook</div>
								</div>
								<span class="shd-gallery-tile__zoom" aria-hidden="true">↗</span>
							</div>
						</div>

						<div class="shd-gallery-subrow">
							<div
								class="shd-gallery-tile"
								role="button"
								tabindex="0"
								data-gallery-img="<?php echo esc_url( $asset_img . '/print-workshop.jpg' ); ?>"
								data-gallery-title="Workshop Digital Printing 2400 DPI"
								data-gallery-desc="Area produksi cetak brosur, stiker vinyl die-cut, kartu nama, dan kalibrasi warna CMYK."
							>
								<span class="shd-gallery-tile__tag">Workshop Cetak</span>
								<img src="<?php echo esc_url( $asset_img . '/print-workshop.jpg' ); ?>" alt="Workshop mesin cetak digital printing dan meja hasil cetak">
								<div class="shd-gallery-tile__scrim">
									<div>
										<div class="shd-gallery-tile__title">Studio Produksi 2400 DPI</div>
										<div class="shd-gallery-tile__sub">Cetak cepat &amp; kontrol warna presisi</div>
									</div>
									<span class="shd-gallery-tile__zoom" aria-hidden="true">↗</span>
								</div>
							</div>

							<div
								class="shd-gallery-tile"
								role="button"
								tabindex="0"
								data-gallery-img="<?php echo esc_url( $asset_img . '/about-collage-1.jpg' ); ?>"
								data-gallery-title="Meja Sampel Kemasan &amp; Kertas"
								data-gallery-desc="Koleksi contoh softbox Ivory 310gsm, pouch kraft custom, dan palet sticky notes."
							>
								<span class="shd-gallery-tile__tag">Sampel Bahan</span>
								<img src="<?php echo esc_url( $asset_img . '/about-collage-1.jpg' ); ?>" alt="Sampel kemasan custom, sticky notes, dan alat tulis">
								<div class="shd-gallery-tile__scrim">
									<div>
										<div class="shd-gallery-tile__title">Sampel Kemasan &amp; Kertas</div>
										<div class="shd-gallery-tile__sub">Cek ketebalan &amp; laminasi langsung</div>
									</div>
									<span class="shd-gallery-tile__zoom" aria-hidden="true">↗</span>
								</div>
							</div>
						</div>
					</div>

					<!-- Right: Interactive Map & Store Visit Card -->
					<div class="shd-map-card">
						<div class="shd-map-frame-wrap">
							<span class="shd-map-pin-badge">Sadhastera Stationery &bull; Purworejo</span>
							<iframe
								class="shd-map-iframe"
								title="Peta Lokasi Sadhastera Stationery Purworejo"
								loading="lazy"
								src="https://www.openstreetmap.org/export/embed.html?bbox=110.0020%2C-7.7235%2C110.0240%2C-7.7075&amp;layer=mapnik&amp;marker=-7.7160%2C110.0130"
							></iframe>
						</div>

						<div class="shd-map-meta-grid">
							<div class="shd-map-meta-box">
								<div class="shd-map-meta-box__label">Alamat Toko Utama</div>
								<div class="shd-map-meta-box__val">Jl. WR. Supratman Utara, Bangjo Pasar Mati, Cangkrep Lor, Purworejo</div>
							</div>
							<div class="shd-map-meta-box">
								<div class="shd-map-meta-box__label">Jam Operasional</div>
								<div class="shd-map-meta-box__val">Senin–Sabtu: 06.00 – 20.30 WIB<br>Minggu &amp; Libur: 07.00 – 21.00 WIB</div>
							</div>
						</div>

						<div class="shd-map-actions">
							<a
								href="https://maps.google.com/?q=Jl.+WR.+Supratman+Utara,+Bangjo+Pasar+Mati,+Cangkrep+Lor,+Purworejo"
								target="_blank"
								rel="noopener noreferrer"
								class="shd-btn shd-btn--primary"
							>
								<span>Buka Rute Google Maps ↗</span>
							</a>
							<button
								type="button"
								class="shd-btn shd-btn--secondary"
								data-copy-address="Jl. WR. Supratman Utara, Bangjo Pasar Mati, Cangkrep Lor, Purworejo"
							>
								<span>Salin Alamat</span>
							</button>
						</div>

						<div style="font-size:12px;color:var(--shd-text-muted);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:4px;border-top:1px dashed var(--shd-border);">
							<span>✓ 2 Lokasi Toko di Purworejo</span>
							<span>✓ Melayani Ambil di Toko &amp; Pesan Online</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>

	<!-- =====================================================================
	     VIEW 2: SUB-HALAMAN PRODUK LENGKAP (#/produk — E-COMMERCE CATALOG)
	     ===================================================================== -->
	<div id="shdPageProducts" class="shd-page-view is-hidden">
		<section class="shd-subpage-hero">
			<div class="shd-container">
				<div class="shd-subpage-hero__row">
					<div>
						<nav class="shd-breadcrumb" aria-label="Breadcrumb">
							<a href="#/" data-nav-page="home">Beranda</a>
							<span>/</span>
							<span>Produk</span>
							<span>/</span>
							<strong id="shdActiveCategoryBreadcrumb">Semua Kategori ATK &amp; Printing</strong>
						</nav>
						<h1 id="shdCatalogHeading">Katalog Lengkap ATK &amp; Digital Printing</h1>
						<p id="shdCatalogSubheading">
							Menampilkan seluruh SKU alat tulis, kertas, perlengkapan kantor, dan layanan cetak dengan filter lengkap, tampilan baris tabel grosir, dan harga bertingkat.
						</p>
					</div>
					<div style="display:flex;gap:10px;flex-wrap:wrap;">
						<a href="#/" class="shd-btn shd-btn--secondary shd-btn--sm" data-nav-page="home">← Kembali ke Beranda</a>
						<button type="button" class="shd-btn shd-btn--secondary shd-btn--sm" id="shdResetFiltersBtn">Reset Semua Filter</button>
					</div>
				</div>
			</div>
		</section>

		<!-- 5-Category Quick Jump Cards -->
		<section class="shd-cat-strip" aria-label="Pilih Kategori Produk">
			<div class="shd-container">
				<div class="shd-cat-strip__grid">
					<?php foreach ( $categories as $cat ) : ?>
						<button type="button" class="shd-cat-card" data-filter-cat="<?php echo esc_attr( $cat['slug'] ); ?>">
							<div class="shd-cat-card__top">
								<span class="shd-cat-card__icon">
									<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"></rect><path d="M9 12h6M12 9v6"></path></svg>
								</span>
								<span class="shd-cat-card__count"><?php echo count( $cat['subitems'] ); ?> Sub-Kategori</span>
							</div>
							<div class="shd-cat-card__title"><?php echo esc_html( $cat['name'] ); ?></div>
							<div class="shd-cat-card__desc"><?php echo esc_html( $cat['short_desc'] ); ?></div>
						</button>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- Multi-Row E-Commerce Catalog Section -->
		<section class="shd-catalog-section" id="katalog-produk">
			<div class="shd-container">
				<div class="shd-toolbar">
					<div class="shd-toolbar__left">
						<button type="button" class="shd-filter-drawer-btn" id="shdMobileFilterBtn">
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line></svg>
							<span>Filter Produk</span>
						</button>

						<div class="shd-toolbar-search">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
							<input type="search" id="shdCatalogSearchInput" placeholder="Filter nama barang, SKU (mis. 2B, HVS, Vinyl)..." aria-label="Filter produk di katalog">
						</div>

						<select id="shdSubcategorySelect" class="shd-select" aria-label="Filter Sub-Kategori">
							<option value="all">Semua Sub-Kategori</option>
						</select>
					</div>

					<div class="shd-toolbar__right">
						<select id="shdSortSelect" class="shd-select" aria-label="Urutkan Produk">
							<option value="popular">Urutkan: Paling Laris</option>
							<option value="price-asc">Harga: Terendah ke Tertinggi</option>
							<option value="price-desc">Harga: Tertinggi ke Terendah</option>
							<option value="discount">Diskon Grosir Terbesar</option>
							<option value="newest">Terbaru</option>
						</select>

						<select id="shdPerPageSelect" class="shd-select" aria-label="Jumlah Produk Per Halaman">
							<option value="12">12 / halaman</option>
							<option value="20" selected>20 / halaman</option>
							<option value="40">40 / halaman</option>
						</select>

						<div class="shd-view-switch" role="group" aria-label="Pilih mode tampilan katalog">
							<button type="button" class="shd-view-switch__btn is-active" data-view-mode="grid" id="shdViewGridBtn">
								<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
								<span>Grid</span>
							</button>
							<button type="button" class="shd-view-switch__btn" data-view-mode="compact" id="shdViewCompactBtn">
								<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
								<span>Compact Grosir</span>
							</button>
						</div>
					</div>
				</div>

				<div class="shd-catalog-layout">
					<aside class="shd-filter-sidebar" id="shdFilterSidebar" aria-label="Filter Katalog">
						<div class="shd-mobile-filter-head">
							<strong style="font-family:var(--shd-font-display);font-size:16px;">Filter Katalog</strong>
							<button type="button" class="shd-modal__close" id="shdMobileFilterCloseBtn" style="position:static;margin:0;" aria-label="Tutup filter">✕</button>
						</div>
						<div class="shd-filter-group">
							<div class="shd-filter-group__title"><span>Kategori Utama</span></div>
							<div class="shd-filter-list" id="shdCategoryFilterList">
								<label class="shd-filter-check">
									<span class="shd-filter-check__left">
										<input type="radio" name="shd_cat_filter" value="all" checked>
										<span>Semua Kategori</span>
									</span>
									<span class="shd-filter-check__count" id="shdTotalSkuCount"><?php echo count( $all_products ); ?></span>
								</label>
								<?php foreach ( $categories as $cat ) : ?>
									<label class="shd-filter-check">
										<span class="shd-filter-check__left">
											<input type="radio" name="shd_cat_filter" value="<?php echo esc_attr( $cat['slug'] ); ?>">
											<span><?php echo esc_html( $cat['name'] ); ?></span>
										</span>
									</label>
								<?php endforeach; ?>
							</div>
						</div>

						<div class="shd-filter-group">
							<div class="shd-filter-group__title"><span>Merk / Brand</span></div>
							<div class="shd-filter-list" id="shdBrandFilterList">
								<?php
								$brands = [ 'Faber-Castell', 'Joyko', 'Kokuyo', 'Kenko', 'Shadastera Custom' ];
								foreach ( $brands as $brand ) :
									?>
									<label class="shd-filter-check">
										<span class="shd-filter-check__left">
											<input type="checkbox" name="shd_brand_filter" value="<?php echo esc_attr( $brand ); ?>">
											<span><?php echo esc_html( $brand ); ?></span>
										</span>
									</label>
								<?php endforeach; ?>
							</div>
						</div>

						<div class="shd-filter-group">
							<div class="shd-filter-group__title"><span>Rentang Harga (Rp)</span></div>
							<div class="shd-price-inputs">
								<input type="number" id="shdMinPriceInput" placeholder="Min (0)" min="0" step="1000" aria-label="Harga Minimum">
								<input type="number" id="shdMaxPriceInput" placeholder="Maks (250000)" min="0" step="5000" aria-label="Harga Maksimum">
							</div>
						</div>

						<div class="shd-filter-group">
							<div class="shd-filter-group__title"><span>Tipe &amp; Ketersediaan</span></div>
							<div class="shd-filter-list">
								<label class="shd-filter-check">
									<span class="shd-filter-check__left">
										<input type="checkbox" id="shdFilterWholesaleOnly">
										<span>Ada Harga Grosir</span>
									</span>
								</label>
								<label class="shd-filter-check">
									<span class="shd-filter-check__left">
										<input type="checkbox" id="shdFilterReadyStock" checked>
										<span>Ready Stock Saja</span>
									</span>
								</label>
							</div>
						</div>
						<button type="button" class="shd-btn shd-btn--primary shd-mobile-filter-apply" id="shdMobileFilterApplyBtn">Terapkan &amp; Tutup Filter</button>
					</aside>

					<div>
						<div class="shd-product-grid" id="shdProductGrid" aria-live="polite">
							<!-- Populated by main.js -->
						</div>

						<div class="shd-pagination-bar">
							<div class="shd-pagination-info" id="shdPaginationSummary">
								Menampilkan 1–20 dari <?php echo count( $all_products ); ?> produk
							</div>
							<div class="shd-pagination-controls" id="shdPaginationButtons"></div>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>

	<!-- =====================================================================
	     VIEW 3: HALAMAN CHECKOUT (#/checkout)
	     ===================================================================== -->
	<div id="shdPageCheckout" class="shd-page-view is-hidden">
		<section class="shd-subpage-hero">
			<div class="shd-container">
				<div class="shd-subpage-hero__row">
					<div>
						<nav class="shd-breadcrumb" aria-label="Breadcrumb">
							<a href="#/" data-nav-page="home">Beranda</a><span>/</span>
							<a href="#/produk" data-nav-page="produk">Belanja</a><span>/</span>
							<strong>Checkout Pesanan</strong>
						</nav>
						<h1>Checkout Pemesanan Produk</h1>
						<p>Lengkapi data pemesan untuk menyelesaikan pesanan di Sadhastera Stationery Purworejo.</p>
					</div>
					<a href="#/produk" class="shd-btn shd-btn--secondary shd-btn--sm" data-nav-page="produk">← Kembali Belanja</a>
				</div>
			</div>
		</section>

		<section class="shd-subpage-section">
			<div class="shd-container">
				<div class="shd-checkout-grid">
					<form class="shd-panel-card shd-form-stack" id="shdCheckoutForm" onsubmit="return false;">
						<h2 class="shd-panel-card__title">Data Pelanggan &amp; Pengiriman</h2>
						<p class="shd-panel-card__sub">Pastikan nomor telepon/WhatsApp aktif agar tim toko mudah melakukan konfirmasi pesanan.</p>

						<div class="shd-form-row-2">
							<div class="shd-form-field">
								<label for="shdChkName">Nama Lengkap *</label>
								<input type="text" id="shdChkName" required placeholder="Contoh: Rina Kusuma / SMAN 1 Purworejo">
							</div>
							<div class="shd-form-field">
								<label for="shdChkPhone">No. Telepon / WhatsApp *</label>
								<input type="tel" id="shdChkPhone" required placeholder="Contoh: 081234567890">
							</div>
						</div>

						<div class="shd-form-field">
							<label for="shdChkMethod">Metode Pengambilan / Pengiriman</label>
							<select id="shdChkMethod">
								<option value="Ambil di Toko (Jl. WR. Supratman Utara, Purworejo)">Ambil di Toko (Jl. WR. Supratman Utara, Purworejo)</option>
								<option value="Kirim Area Purworejo (Kurir Lokal / Ojol)">Kirim Area Purworejo (Kurir Lokal / Ojol)</option>
								<option value="Pengiriman Ekspedisi">Pengiriman Ekspedisi (Konfirmasi Ongkir via WA)</option>
							</select>
						</div>

						<div class="shd-form-field">
							<label for="shdChkAddress">Alamat Lengkap / Catatan Pesanan *</label>
							<textarea id="shdChkAddress" rows="3" required placeholder="Tuliskan alamat pengiriman atau catatan pesanan (misal: jam ambil di toko, cetak dokumen, dll.)"></textarea>
						</div>

						<div style="display:flex;gap:12px;flex-wrap:wrap;padding-top:6px;">
							<button type="submit" class="shd-btn shd-btn--primary" id="shdSubmitOrderBtn">Buat Pesanan Sekarang</button>
							<button type="button" class="shd-btn shd-btn--secondary" id="shdCheckoutSendWaBtn">Kirim Rincian via WhatsApp</button>
						</div>

						<div id="shdCheckoutConfirmation" style="display:none;background:#ECFDF5;border:1px solid #6EE7B7;border-radius:12px;padding:16px;"></div>
					</form>

					<aside class="shd-panel-card">
						<h3 class="shd-panel-card__title">Ringkasan Pemesanan</h3>
						<p class="shd-panel-card__sub">Daftar produk yang akan dipesan beserta total pembayaran.</p>
						<div id="shdCheckoutItemsList" style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;"></div>
						<div style="border-top:1px solid var(--shd-border-strong);padding-top:12px;">
							<div class="shd-cart-summary-line"><span>Subtotal Normal</span><span id="shdChkRawSub">Rp0</span></div>
							<div class="shd-cart-summary-line" style="color:var(--shd-mint-deep);font-weight:600;"><span>Hemat Grosir</span><span id="shdChkSave">-Rp0</span></div>
							<div class="shd-cart-summary-line shd-cart-summary-line--total"><span>Total Pembayaran</span><span id="shdChkTotal">Rp0</span></div>
						</div>
					</aside>
				</div>
			</div>
		</section>
	</div>

	<!-- =====================================================================
	     VIEW 4: HALAMAN AKUN & DASHBOARD ADMIN (#/akun)
	     ===================================================================== -->
	<div id="shdPageAccount" class="shd-page-view is-hidden">
		<section class="shd-subpage-hero">
			<div class="shd-container">
				<div class="shd-subpage-hero__row">
					<div>
						<nav class="shd-breadcrumb" aria-label="Breadcrumb">
							<a href="#/" data-nav-page="home">Beranda</a><span>/</span>
							<strong>Akun &amp; Pengelola Toko</strong>
						</nav>
						<h1>Akun Pelanggan &amp; Manajemen Pesanan</h1>
						<p>Kelola akun pelanggan, pantau riwayat pemesanan, atau kelola produk dan pesanan masuk melalui tab Dashboard Admin.</p>
					</div>
					<a href="#/produk" class="shd-btn shd-btn--secondary shd-btn--sm" data-nav-page="produk">← Kembali Belanja</a>
				</div>
			</div>
		</section>

		<section class="shd-subpage-section">
			<div class="shd-container">
				<div class="shd-account-tabs" role="tablist">
					<button type="button" class="shd-featured-tab is-active" data-account-tab-btn="profile">Profil &amp; Login/Daftar</button>
					<button type="button" class="shd-featured-tab" data-account-tab-btn="orders">Riwayat Pesanan</button>
					<button type="button" class="shd-featured-tab" data-account-tab-btn="admin">Dashboard Admin</button>
				</div>

				<div id="shdAccountTabContent">
					<!-- Hydrated dynamically by main.js -->
				</div>
			</div>
		</section>
	</div>
</main>

<?php
get_footer();
