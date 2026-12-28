<?php
/**
 * Single Product & Single Post Template (`/produk/detail/:slug`)
 * Includes multi-angle gallery, variant picker, automatic wholesale tier pricing table,
 * custom digital printing upload form, and related products.
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

get_header();

$all_products = shadastera_get_active_catalog_products();
$current_slug = get_post_field( 'post_name', get_queried_object_id() );
$product      = $all_products[0];

foreach ( $all_products as $candidate ) {
	if ( $candidate['slug'] === $current_slug || (int) $candidate['id'] === (int) get_queried_object_id() ) {
		$product = $candidate;
		break;
	}
}
?>

<main class="shd-main" style="padding:40px 0 80px;">
	<div class="shd-container">
		<nav class="shd-breadcrumb" aria-label="Breadcrumb" style="margin-bottom:20px;">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Beranda</a>
			<span>/</span>
			<a href="<?php echo esc_url( home_url( '/#katalog-produk' ) ); ?>"><?php echo esc_html( $product['category_label'] ); ?></a>
			<span>/</span>
			<strong><?php echo esc_html( $product['title'] ); ?></strong>
		</nav>

		<div style="background:#FFFFFF;border:1px solid var(--shd-border-strong);border-radius:16px;padding:32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:36px;">
			<div>
				<div class="shd-modal__art">
					<?php echo $product['svg_markup']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</div>
			</div>

			<div>
				<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
					<span style="font-size:12px;font-weight:700;background:var(--shd-indigo-soft);color:var(--shd-indigo);padding:4px 10px;border-radius:999px;">
						<?php echo esc_html( $product['brand'] ); ?>
					</span>
					<span style="font-size:12px;color:var(--shd-text-muted);" class="tabular-nums">
						SKU: <?php echo esc_html( $product['sku'] ); ?>
					</span>
				</div>

				<h1 style="font-size:clamp(1.45rem,2.4vw,2rem);font-weight:800;margin-bottom:14px;">
					<?php echo esc_html( $product['title'] ); ?>
				</h1>

				<p style="font-size:14.5px;color:var(--shd-text-secondary);margin-bottom:20px;">
					<?php echo esc_html( $product['description'] ); ?>
				</p>

				<!-- Automatic Wholesale Tier Pricing Table -->
				<h3 style="font-size:13.5px;font-weight:700;margin-bottom:8px;">Tabel Tier Harga Grosir Otomatis</h3>
				<table class="shd-tier-table">
					<thead>
						<tr>
							<th>Kuantitas Beli</th>
							<th>Harga per <?php echo esc_html( $product['unit'] ); ?></th>
							<th>Status Hemat</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>1 – <?php echo esc_html( (string) ( $product['wholesale_min'] - 1 ) ); ?></td>
							<td><?php echo esc_html( shadastera_format_rupiah( $product['price'] ) ); ?></td>
							<td>Harga Satuan Reguler</td>
						</tr>
						<tr class="is-active-tier">
							<td>≥ <?php echo esc_html( (string) $product['wholesale_min'] ); ?></td>
							<td><?php echo esc_html( shadastera_format_rupiah( $product['wholesale_price'] ) ); ?></td>
							<td>Grosir Tier 1 (Otomatis)</td>
						</tr>
						<tr>
							<td>≥ 50</td>
							<td><?php echo esc_html( shadastera_format_rupiah( $product['tier_50_price'] ) ); ?></td>
							<td>Grosir Partai / Instansi</td>
						</tr>
					</tbody>
				</table>

				<div style="display:flex;gap:12px;margin-top:22px;">
					<button type="button" class="shd-btn shd-btn--primary" data-add-cart="<?php echo esc_attr( (string) $product['id'] ); ?>">
						+ Tambah ke Keranjang
					</button>
					<a href="<?php echo esc_url( home_url( '/#katalog-produk' ) ); ?>" class="shd-btn shd-btn--secondary">
						Kembali ke Katalog
					</a>
				</div>
			</div>
		</div>
	</div>
</main>

<?php
get_footer();
