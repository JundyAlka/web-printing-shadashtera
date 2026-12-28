<?php
/**
 * Standard Page & Archive Template
 *
 * @package Shadastera
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>

<main class="shd-main" style="padding:48px 0 80px;">
	<div class="shd-container">
		<?php if ( have_posts() ) : ?>
			<?php while ( have_posts() ) : the_post(); ?>
				<article style="background:#FFFFFF;border:1px solid var(--shd-border-strong);border-radius:16px;padding:32px;">
					<h1 style="font-size:2rem;font-weight:800;margin-bottom:18px;"><?php the_title(); ?></h1>
					<div class="entry-content">
						<?php the_content(); ?>
					</div>
				</article>
			<?php endwhile; ?>
		<?php endif; ?>
	</div>
</main>

<?php
get_footer();
