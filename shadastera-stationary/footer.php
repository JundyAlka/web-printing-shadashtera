<?php
/**
 * Site Footer, Quick View Modal, Slide-Over Cart Drawer, Floating WA, and Toast Container
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;
?>

<!-- Quick View & Product Detail Modal -->
<div class="shd-modal-backdrop" id="shdQuickViewModal" role="dialog" aria-modal="true" aria-labelledby="shdModalTitle">
	<div class="shd-modal">
		<button type="button" class="shd-modal__close" id="shdModalCloseBtn" aria-label="Tutup pratinjau produk">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
				<line x1="18" y1="6" x2="6" y2="18"></line>
				<line x1="6" y1="6" x2="18" y2="18"></line>
			</svg>
		</button>
		<div class="shd-modal__grid" id="shdModalContent">
			<!-- Populated dynamically by assets/js/main.js -->
		</div>
	</div>
</div>

<!-- Slide-Over Shopping Cart & Checkout Drawer -->
<div class="shd-drawer-backdrop" id="shdCartDrawerBackdrop" aria-hidden="true">
	<aside class="shd-cart-drawer" role="dialog" aria-modal="true" aria-label="Keranjang Belanja Sadhastera Stationery">
		<div class="shd-cart-drawer__head">
			<div>
				<div class="shd-cart-drawer__title">Keranjang Belanja</div>
				<div style="font-size:12px;color:var(--shd-text-muted);">Periksa item, kuantitas, &amp; subtotal pesanan Anda</div>
			</div>
			<button type="button" class="shd-modal__close" id="shdCartCloseBtn" style="position:static;margin:0;" aria-label="Tutup keranjang">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
		</div>

		<div class="shd-cart-drawer__body" id="shdCartItemsList">
			<!-- Populated by JS -->
		</div>

		<div class="shd-cart-drawer__foot">
			<div class="shd-cart-summary-line">
				<span>Subtotal Normal</span>
				<span id="shdCartRawSubtotal">Rp0</span>
			</div>
			<div class="shd-cart-summary-line" style="color:var(--shd-mint-deep);font-weight:600;">
				<span>Hemat Diskon Tier Grosir</span>
				<span id="shdCartWholesaleSave">-Rp0</span>
			</div>
			<div class="shd-cart-summary-line shd-cart-summary-line--total">
				<span>Total Estimasi</span>
				<span id="shdCartFinalTotal">Rp0</span>
			</div>

			<div style="display:flex;flex-direction:column;gap:8px;">
				<button type="button" class="shd-btn shd-btn--primary" id="shdProceedCheckoutBtn" style="width:100%;">
					<span>Lanjutkan ke Checkout →</span>
				</button>
				<button type="button" class="shd-btn shd-btn--secondary shd-btn--sm" id="shdCheckoutWaBtn" style="width:100%;">
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
						<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
					</svg>
					<span>Pesan Cepat via WhatsApp</span>
				</button>
			</div>
		</div>
	</aside>
</div>

<!-- Toast Feedback Container -->
<div class="shd-toast-container" id="shdToastContainer" aria-live="polite"></div>

<!-- Floating WhatsApp Action + Animated Prompt Label -->
<div class="shd-wa-fab" aria-label="Chat WhatsApp Layanan Print &amp; Fotocopy">
	<a
		href="https://wa.me/6281234567890?text=Halo%20Admin%20Sadhastera%20Stationery%2C%20saya%20mau%20print%20%2F%20fotocopy%20sekarang!"
		target="_blank"
		rel="noopener noreferrer"
		class="shd-wa-fab__bubble"
	>
		<span class="shd-wa-fab__dot" aria-hidden="true"></span>
		<span>Mau print / fotocopy sekarang?</span>
	</a>
	<a
		href="https://wa.me/6281234567890?text=Halo%20Admin%20Sadhastera%20Stationery%2C%20saya%20mau%20print%20%2F%20fotocopy%20sekarang!"
		target="_blank"
		rel="noopener noreferrer"
		class="shd-wa-fab__btn"
		aria-label="Chat WhatsApp 0812-3456-7890"
		title="WhatsApp 0812-3456-7890"
	>
		<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.88-9.91 9.88zm5.43-7.4c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/>
		</svg>
	</a>
</div>

<!-- Main Site Footer -->
<footer class="shd-footer">
	<div class="shd-container">
		<div class="shd-footer__grid">
			<div>
				<div class="shd-brand" style="margin-bottom:14px;">
					<span class="shd-brand__mark">S</span>
					<span class="shd-brand__text">
						<span class="shd-brand__name" style="color:#FFFFFF;">Sadhastera Stationery</span>
						<span class="shd-brand__tag" style="color:var(--shd-obsidian-muted);">ATK &amp; Jasa Percetakan Purworejo</span>
					</span>
				</div>
				<p style="font-size:13.5px;color:var(--shd-obsidian-muted);line-height:1.65;max-width:40ch;margin:0 0 14px;">
					Jl. WR. Supratman Utara, Bangjo Pasar Mati, Cangkrep Lor, Purworejo. Melayani alat tulis sekolah, perlengkapan kantor, kertas, serta jasa fotokopi &amp; percetakan.
				</p>
				<div style="font-size:12.5px;color:var(--shd-mint);font-weight:600;line-height:1.6;">
					WA: 0812-3456-7890 &bull; halo@sadhastera.id<br>
					Senin–Sabtu 06.00–20.30 WIB &bull; Minggu &amp; Libur 07.00–21.00 WIB
				</div>
			</div>

			<div>
				<div class="shd-footer__title">Menu Belanja</div>
				<ul class="shd-footer__links">
					<li><a href="#/produk" data-filter-cat="alat-tulis-pensil">Alat Tulis &amp; Pensil</a></li>
					<li><a href="#/produk" data-filter-cat="buku-kertas">Buku Catatan &amp; Kertas</a></li>
					<li><a href="#/produk" data-filter-cat="perlengkapan-kantor">Perlengkapan Kantor (ATK)</a></li>
					<li><a href="#/produk" data-filter-cat="alat-gambar-kreatif">Alat Gambar &amp; Kreatif</a></li>
					<li><a href="#/produk" data-nav-page="produk">Semua Produk Belanja</a></li>
				</ul>
			</div>

			<div>
				<div class="shd-footer__title">Jasa Percetakan &amp; Akun</div>
				<ul class="shd-footer__links">
					<li><a href="#kalkulator-printing" data-scroll-target="kalkulator-printing">Fotocopy, Print &amp; Stiker Vinyl</a></li>
					<li><a href="#kalkulator-printing" data-scroll-target="kalkulator-printing">Brosur, Kartu Nama &amp; Dokumen</a></li>
					<li><a href="#/checkout" data-nav-page="checkout">Halaman Checkout Pesanan</a></li>
					<li><a href="#/akun" data-nav-page="akun">Akun Saya &amp; Riwayat Pesanan</a></li>
					<li><a href="#/akun" data-nav-page="akun" data-account-tab="admin">Dashboard Admin Toko</a></li>
				</ul>
			</div>

			<div>
				<div class="shd-footer__title">Lokasi &amp; Media Sosial</div>
				<ul class="shd-footer__links">
					<li><a href="#/" data-nav-page="home">Beranda Utama</a></li>
					<li><a href="#lokasi-galeri" data-scroll-target="lokasi-galeri">Galeri Toko &amp; Peta Purworejo</a></li>
					<li><a href="https://maps.google.com/?q=Jl.+WR.+Supratman+Utara,+Bangjo+Pasar+Mati,+Cangkrep+Lor,+Purworejo" target="_blank" rel="noopener noreferrer">Buka Lokasi Google Maps ↗</a></li>
					<li><a href="https://instagram.com/sadhasterastationery" target="_blank" rel="noopener noreferrer">Instagram @sadhasterastationery</a></li>
					<li><a href="#" data-toggle-breakui>Mode Uji Stress-Test UI</a></li>
				</ul>
			</div>
		</div>

		<div class="shd-footer__bottom">
			<div>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Sadhastera Stationery — Purworejo. Seluruh hak cipta dilindungi.</div>
			<div>Alat Tulis Sekolah &amp; Kantor &bull; Jasa Percetakan &bull; Pemesanan Online &amp; WhatsApp</div>
		</div>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
