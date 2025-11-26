<?php
/**
 * Team Section Template
 *
 * @package ENVi_Studios
 */
?>

<section class="team-section section-padding" id="team">
    <div class="container-custom">
        <div class="section-header scroll-reveal">
            <span class="section-label">Our Team</span>
            <h2 class="section-title">Meet the visionaries</h2>
            <p class="section-description">
                The passionate team behind ENVi Studios, dedicated to funding the future.
            </p>
        </div>
        
        <div class="team-grid">
            <?php
            $team_query = new WP_Query(array(
                'post_type' => 'team',
                'posts_per_page' => 8,
                'orderby' => 'menu_order',
                'order' => 'ASC',
            ));
            
            if ($team_query->have_posts()) :
                while ($team_query->have_posts()) : $team_query->the_post();
            ?>
                <div class="team-member scroll-reveal stagger-item">
                    <div class="member-image">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('medium', array('class' => 'member-photo')); ?>
                        <?php else : ?>
                            <img src="<?php echo get_template_directory_uri(); ?>/assets/images/team-placeholder.jpg" alt="<?php the_title(); ?>" />
                        <?php endif; ?>
                        
                        <div class="member-social">
                            <?php
                            $linkedin = get_post_meta(get_the_ID(), 'team_linkedin', true);
                            $twitter = get_post_meta(get_the_ID(), 'team_twitter', true);
                            $github = get_post_meta(get_the_ID(), 'team_github', true);
                            ?>
                            <?php if ($linkedin) : ?>
                                <a href="<?php echo esc_url($linkedin); ?>" target="_blank" aria-label="LinkedIn">in</a>
                            <?php endif; ?>
                            <?php if ($twitter) : ?>
                                <a href="<?php echo esc_url($twitter); ?>" target="_blank" aria-label="Twitter">tw</a>
                            <?php endif; ?>
                            <?php if ($github) : ?>
                                <a href="<?php echo esc_url($github); ?>" target="_blank" aria-label="GitHub">gh</a>
                            <?php endif; ?>
                        </div>
                    </div>
                    <h3 class="member-name"><?php the_title(); ?></h3>
                    <p class="member-role"><?php echo get_post_meta(get_the_ID(), 'team_role', true) ?: 'Team Member'; ?></p>
                    <?php if (get_the_excerpt()) : ?>
                        <p class="member-bio"><?php echo wp_trim_words(get_the_excerpt(), 20); ?></p>
                    <?php endif; ?>
                </div>
            <?php
                endwhile;
                wp_reset_postdata();
            else :
            ?>
                <!-- Default team members if no posts exist -->
                <div class="team-member scroll-reveal stagger-item">
                    <div class="member-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/team-placeholder.jpg" alt="Team Member" />
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn">in</a>
                            <a href="#" aria-label="Twitter">tw</a>
                        </div>
                    </div>
                    <h3 class="member-name">John Doe</h3>
                    <p class="member-role">Founder & CEO</p>
                </div>
                
                <div class="team-member scroll-reveal stagger-item">
                    <div class="member-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/team-placeholder.jpg" alt="Team Member" />
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn">in</a>
                            <a href="#" aria-label="Twitter">tw</a>
                        </div>
                    </div>
                    <h3 class="member-name">Jane Smith</h3>
                    <p class="member-role">CTO</p>
                </div>
                
                <div class="team-member scroll-reveal stagger-item">
                    <div class="member-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/team-placeholder.jpg" alt="Team Member" />
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn">in</a>
                            <a href="#" aria-label="GitHub">gh</a>
                        </div>
                    </div>
                    <h3 class="member-name">Mike Johnson</h3>
                    <p class="member-role">Head of Investments</p>
                </div>
                
                <div class="team-member scroll-reveal stagger-item">
                    <div class="member-image">
                        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/team-placeholder.jpg" alt="Team Member" />
                        <div class="member-social">
                            <a href="#" aria-label="LinkedIn">in</a>
                            <a href="#" aria-label="Twitter">tw</a>
                        </div>
                    </div>
                    <h3 class="member-name">Sarah Williams</h3>
                    <p class="member-role">Head of Operations</p>
                </div>
            <?php endif; ?>
        </div>
    </div>
</section>

