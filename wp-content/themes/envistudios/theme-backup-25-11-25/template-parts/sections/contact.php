<?php
/**
 * Contact Section Template
 *
 * @package ENVi_Studios
 */
?>

<section class="contact-section section-padding" id="contact">
    <div class="container-custom">
        <div class="contact-content contact-content--centered">
            <div class="contact-header">
                <div class="section-header">
                    <h2 class="section-title">Tell us what you're building</h2>
                    <p class="section-description">
                        Send a short message and we'll come back with a clear plan, timelines, and next steps.
                    </p>
                </div>
            </div>
            
            <div class="contact-form">
                <form id="contact-form" method="post">
                    <?php wp_nonce_field('envi_contact_form', 'envi_contact_nonce'); ?>
                    <input type="hidden" name="action" value="envi_contact_form_submit">
                    
                    <div class="form-group">
                        <label for="contact-name">Name</label>
                        <input type="text" id="contact-name" name="name" required placeholder="Your name here">
                    </div>
                    
                    <div class="form-group">
                        <label for="contact-email">Email</label>
                        <input type="email" id="contact-email" name="email" required placeholder="Your email here">
                    </div>
                    
                    <div class="form-group">
                        <label for="contact-company">Company <span class="optional">(optional)</span></label>
                        <input type="text" id="contact-company" name="company" placeholder="Your company here">
                    </div>
                    
                    <div class="form-group">
                        <label for="contact-message">Message</label>
                        <textarea id="contact-message" name="message" required placeholder="Tell us about your project"></textarea>
                    </div>
                    
                    <button type="submit" class="form-submit">
                        <span>Send message</span>
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>

