<?php
/**
 * Template Name: Home Template
 * 
 * The template for displaying the home page with all sections
 *
 * @package ENVI_Studios
 */

get_header();
?>

<main id="main-content" class="main-content">
    <?php
    // Include all sections
    get_template_part('template-parts/sections/hero');
    get_template_part('template-parts/sections/about'); // Why People Choose ENVI Studios
    get_template_part('template-parts/sections/expertise');

    get_template_part('template-parts/sections/services');
    get_template_part('template-parts/sections/portfolio'); // Recent Work
    get_template_part('template-parts/sections/testimonials');
    get_template_part('template-parts/sections/contact');
    ?>
</main>
<script>
      
    </script>
<?php
get_footer();

