<?php
/**
 * ENVi Studios Theme Functions
 *
 * @package ENVi_Studios
 */

if (!defined('ABSPATH')) {
    exit;
}

// Theme setup
function envi_studios_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'envi-studios'),
        'footer' => __('Footer Menu', 'envi-studios'),
    ));
}
add_action('after_setup_theme', 'envi_studios_setup');

// Enqueue styles and scripts
function envi_studios_scripts() {
    // Enqueue Tailwind CSS
    wp_enqueue_style('tailwind-css', get_stylesheet_directory_uri() . '/assets/dist/tailwind.css', array(), '1.0.0');
    wp_enqueue_style('slick-css', 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick.min.css', array(), '1.0.0');
    wp_enqueue_style('slick-theme-css', 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick-theme.min.css', array(), '1.0.0');
    
    // Enqueue AOS (Animate On Scroll) library
    wp_enqueue_style('aos-css', 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css', array(), '2.3.4');
    
    // Enqueue main stylesheet (compiled from SCSS)
    wp_enqueue_style('envi-studios-style', get_stylesheet_directory_uri() . '/assets/dist/theme.css', array(), '1.0.0');
    
    
    
  
    
    // Enqueue GSAP for animations (CDN)
    wp_enqueue_script('gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js', array(), '3.12.2', true);
    wp_enqueue_script('gsap-scrolltrigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js', array('gsap'), '3.12.2', true);
    wp_enqueue_script('gsap-scrollto', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollToPlugin.min.js', array('gsap'), '3.12.2', true);
    wp_enqueue_script('slick-js', 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick.min.js', array('jquery'), '1.9.0', true);
    
    // Enqueue AOS JavaScript
    wp_enqueue_script('aos-js', 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js', array(), '2.3.4', true);
    

    
    // Enqueue main JavaScript - depends on jQuery and Slick for testimonials slider
    wp_enqueue_script('envi-studios-main', get_stylesheet_directory_uri() . '/assets/js/main.js', array('jquery', 'slick-js'), '1.0.0', true);  
    
    // Enqueue active menu script
    wp_enqueue_script('envi-studios-active-menu', get_stylesheet_directory_uri() . '/assets/js/active-menu.js', array(), '1.0.0', true);
    
    // Initialize AOS
    wp_add_inline_script('aos-js', 'AOS.init({ duration: 800, easing: "ease-out", once: true, offset: 100 });');
    
    // Localize script for AJAX
    wp_localize_script('envi-studios-main', 'enviStudios', array(
        'ajaxUrl' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('envi-studios-nonce'),
    ));
}
add_action('wp_enqueue_scripts', 'envi_studios_scripts');

// Register widget areas
function envi_studios_widgets_init() {
    register_sidebar(array(
        'name' => __('Footer Widget Area', 'envi-studios'),
        'id' => 'footer-widget-area',
        'description' => __('Add widgets here to appear in your footer.', 'envi-studios'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget' => '</div>',
        'before_title' => '<h3 class="widget-title">',
        'after_title' => '</h3>',
    ));
}
add_action('widgets_init', 'envi_studios_widgets_init');

// Add custom post types
function envi_studios_custom_post_types() {
    // Portfolio Post Type
    register_post_type('portfolio', array(
        'labels' => array(
            'name' => __('Portfolio', 'envi-studios'),
            'singular_name' => __('Portfolio Item', 'envi-studios'),
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-portfolio',
    ));
    
    // Team Post Type
    register_post_type('team', array(
        'labels' => array(
            'name' => __('Team', 'envi-studios'),
            'singular_name' => __('Team Member', 'envi-studios'),
        ),
        'public' => true,
        'has_archive' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-groups',
    ));
}
add_action('init', 'envi_studios_custom_post_types');

// Custom excerpt length
function envi_studios_excerpt_length($length) {
    return 30;
}
add_filter('excerpt_length', 'envi_studios_excerpt_length');

// Custom excerpt more
function envi_studios_excerpt_more($more) {
    return '...';
}
add_filter('excerpt_more', 'envi_studios_excerpt_more');

// Handle contact form submission
function envi_studios_handle_contact_form() {
    // Verify nonce
    if (!isset($_POST['envi_contact_nonce']) || !wp_verify_nonce($_POST['envi_contact_nonce'], 'envi_contact_form')) {
        wp_send_json_error(array('message' => 'Security check failed.'));
        return;
    }
    
    // Sanitize input
    $name = sanitize_text_field($_POST['name']);
    $email = sanitize_email($_POST['email']);
    $subject = sanitize_text_field($_POST['subject']);
    $message = sanitize_textarea_field($_POST['message']);
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        wp_send_json_error(array('message' => 'All fields are required.'));
        return;
    }
    
    // Validate email
    if (!is_email($email)) {
        wp_send_json_error(array('message' => 'Invalid email address.'));
        return;
    }
    
    // Prepare email
    $to = get_option('admin_email');
    $email_subject = 'Contact Form: ' . $subject;
    $email_message = "Name: $name\n";
    $email_message .= "Email: $email\n\n";
    $email_message .= "Message:\n$message";
    
    $headers = array(
        'From: ' . $name . ' <' . $email . '>',
        'Reply-To: ' . $email,
        'Content-Type: text/plain; charset=UTF-8'
    );
    
    // Send email
    $sent = wp_mail($to, $email_subject, $email_message, $headers);
    
    if ($sent) {
        wp_send_json_success(array('message' => 'Thank you! Your message has been sent.'));
    } else {
        wp_send_json_error(array('message' => 'Failed to send message. Please try again.'));
    }
}
add_action('wp_ajax_envi_contact_form_submit', 'envi_studios_handle_contact_form');
add_action('wp_ajax_nopriv_envi_contact_form_submit', 'envi_studios_handle_contact_form');
add_action('admin_post_envi_contact_form_submit', 'envi_studios_handle_contact_form');
add_action('admin_post_nopriv_envi_contact_form_submit', 'envi_studios_handle_contact_form');

