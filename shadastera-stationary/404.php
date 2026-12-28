<?php
/**
 * 404 Not Found Template
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<main class="shd-main" style="padding:72px 0 96px;">
	<div class="shd-container" style="max-width:640px;text-align:center;">
		<div style="background:#FFFFFF;border:1px solid var(--shd-border-strong);border-radius:16px;padding:40px 28px;">
			<div style="font-family:var(--shd-font-display);font-weight:800;font-size:48px;color:var(--shd-indigo);line-height:1;">404</div>
			<h1 style="font-size:22px;font-weight:800;margin:12px 0 10px;">Halaman atau SKU Tidak Ditemukan</h1>
			<p style="font-size:14.5px;color:var(--shd-text-secondary);margin:0 0 24px;">
				Produk alat tulis atau layanan cetak yang Anda cari mungkin telah berpindah kategori. Gunakan pencarian langsung di atas atau kembali ke katalog utama.
			</p>
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="shd-btn shd-btn--primary">
				Kembali ke Katalog Shadastera
			</a>
		</div>
	</div>
</main>

<?php
get_footer();
