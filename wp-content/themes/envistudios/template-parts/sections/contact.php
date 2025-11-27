<?php
/**
 * Contact Section Template
 *
 * @package ENVi_Studios
 */
?>

<section class="contact-section section-padding" id="contact" data-aos="fade-up">
    <div class="container mx-auto">
        <div class="contact-content contact-content--centered">
            <div class="mb-0 sm:mb-16">
                <p class="section-label text-sm uppercase tracking-widest text-gray-400 mb-2">Contact</p>
                <h2 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white !leading-[1.1]">
                    <span class="text-yellow-400">Tell us</span> what you're building.
                </h2>
                <p class="section-description text-gray-300 text-lg">
                        Send a short message and we'll come back with a clear plan, timelines, and next steps.
                    </p>
            </div>
           
            
            <div class="contact-form">
                <form id="contact-form" method="post">
                    <?php wp_nonce_field('envi_contact_form', 'envi_contact_nonce'); ?>
                    <input type="hidden" name="action" value="envi_contact_form_submit">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">    
                        <div class="form-group">
                            <label for="contact-name">Name</label>
                            <input type="text" id="contact-name" name="name" required placeholder="Your name here">
                        </div>
                        
                        <div class="form-group">
                            <label for="contact-email">Email</label>
                            <input type="email" id="contact-email" name="email" required placeholder="Your email here">
                        </div>
                    </div>  
                    
                    <div class="form-group">
                        <label for="contact-company">Company <span class="optional">(optional)</span></label>
                        <input type="text" id="contact-company" name="company" placeholder="Your company here">
                    </div>
                    
                    <div class="form-group">
                        <label for="contact-message">Message</label>
                        <textarea id="contact-message" name="message" required placeholder="Tell us about your project"></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-lg block w-full">
                        <span>Send message</span>
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

