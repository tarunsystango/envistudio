<?php
/**
 * Hero Section Template
 *
 * @package ENVi_Studios
 */
?>

<section class="hero-section" id="hero" data-aos="fade-up">
    <div class="hero-video-wrapper">
        <video autoplay muted loop playsinline class="hero-video">
            <source src="<?php echo get_template_directory_uri(); ?>/assets/videos/hero-videp.mp4" type="video/mp4">
        </video>
        <div class="hero-overlay"></div>
    </div>
    <div class="container">
        <div class="hero-content">
            <h1 id="hero-title" class="hero-title"> Talent and tech that keep you ahead.</h1>
            
            <!-- <p class="hero-subtitle">  Flexible staff augmentation and full product builds delivered with deep expertise in AI/ML, Cloud & DevOps, and Web3.</p> -->
            
            <!-- <div class="hero-cta scroll-reveal">
                <a href="#contact" class="btn btn-primary btn--large">
                    <span>Talk directly to the founder</span>
                </a>
            </div> -->
        </div>
        <a href="#why-envi" class="scroll-indicator">
            <span>Scroll to start</span>
        </a>
    </div>  
</section>
<style>
        .hero-section {
            position: relative;
            overflow: hidden;
        }

        .hero-video-wrapper {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
        }

        .hero-video {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5); /* Adjust opacity as needed */
            z-index: 1;
        }

        .hero-content {
            position: relative;
            z-index: 2;
        }
        
        /* 2. CHARACTER SPANS (Added by JavaScript) */
        .char {
            /* CRUCIAL: Allows GSAP to apply transforms (y-axis movement) 
               while maintaining the inline flow of the text */
            display: inline-block;
        }
        
        /* Optional Subtitle Animation */
        .hero-subtitle {
            font-size: 1.5vw;
            margin-top: 15px;
        }
    </style>

