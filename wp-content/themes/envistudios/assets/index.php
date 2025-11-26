<?php
/**
 * Main template file
 *
 * @package ENVi_Studios
 */

get_header();
?>

<main id="main-content test" class="main-content">
    <?php
    // Include sections
    get_template_part('template-parts/sections/hero');
    get_template_part('template-parts/sections/about'); // Why People Choose ENVI Studios
    get_template_part('template-parts/sections/services');
    get_template_part('template-parts/sections/expertise');
    get_template_part('template-parts/sections/portfolio'); // Recent Work
    get_template_part('template-parts/sections/testimonials');
    get_template_part('template-parts/sections/contact');
    ?>
</main>

<?php
get_footer();

