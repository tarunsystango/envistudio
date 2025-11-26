<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <?php wp_head(); ?>
   
</head>
<body <?php body_class('bg-gray-900 overflow-x-hidden js'); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site" style="position: relative; z-index: 1;">
    <div class="cursor" id="custom-cursor" aria-hidden="true">
        <div class="cursor-inner"></div>
    </div>
    <header id="masthead" class="site-header top-0 left-0 right-0 z-50 transition-all duration-300" role="banner">
        <nav class="navbar">
            <span class="navbar-bg"></span>
            <div class="container max-w-6xl mx-auto flex items-center justify-between header-inner relative">
                <div class="flex items-center justify-between h-20 w-full ">
                    <div class="site-branding">
                        <a href="<?php echo esc_url(home_url('/')); ?>" class="text-2xl font-bold tracking-tight">
                            <span class="text-yellow-500">ENVI</span> Studio<span class="text-yellow-500">.</span>
                        </a>
                    </div>
                    
                    <?php
                    if (has_nav_menu('primary')) {
                        wp_nav_menu(array(
                            'theme_location' => 'primary',
                            'menu_class' => 'hidden md:flex items-center space-x-8',
                            'container' => false,
                            'fallback_cb' => false,
                        ));
                    } else {
                        echo '<ul class="hidden md:flex items-center space-x-8">';
                        echo '<li><a href="#why-envi">Why EnviStudios</a></li>';
                        echo '<li><a href="#services">Services</a></li>';
                        echo '<li><a href="#expertise">Expertise</a></li>';
                        echo '<li><a href="#work">Work</a></li>';
                        echo '<li><a href="#contact" class="btn btn-primary">Talk to the Founder</a></li>';
                        echo '</ul>';
                    }
                    ?>
                    
                    <div class="mobile-menu-wrapper md:hidden">
                        <?php
                        if (has_nav_menu('primary')) {
                            wp_nav_menu(array(
                                'theme_location' => 'primary',
                                'menu_class' => 'mobile-menu',
                                'container' => false,
                                'fallback_cb' => false,
                            ));
                        } else {
                            echo '<ul class="mobile-menu">';
                            echo '<li><a href="#services">Services</a></li>';
                            echo '<li><a href="#expertise">Expertise</a></li>';
                            echo '<li><a href="#why-envi">Why EnviStudios</a></li>';
                            echo '<li><a href="#contact" class="btn px-5 btn--primary btn--small">Talk to the Founder</a></li>';
                            echo '</ul>';
                        }
                        ?>
                        <button class="mobile-menu-toggle" aria-label="Toggle menu">
                            <span class="hamburger-line"></span>
                            <span class="hamburger-line"></span>
                            <span class="hamburger-line"></span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    </header>

