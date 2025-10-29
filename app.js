// jQuery Interactive Features

$(document).ready(function() {
    // Header Sticky Functionality
    let lastScroll = 0;
    const header = $('.header');
    
    $(window).on('scroll', function() {
        const currentScroll = $(this).scrollTop();
        
        // Add shadow and background when scrolled
        if (currentScroll > 50) {
            header.addClass('scrolled');
        } else {
            header.removeClass('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile Menu Toggle
    $('.mobile-menu-toggle').on('click', function(e) {
        e.stopPropagation();
        $(this).toggleClass('active');
        $('.nav').toggleClass('active');
        $('body').toggleClass('menu-open');
    });

    // Close mobile menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.header').length) {
            $('.nav').removeClass('active');
            $('.mobile-menu-toggle').removeClass('active');
            $('body').removeClass('menu-open');
        }
    });

    // Close mobile menu when clicking a link
    $('.nav-link').on('click', function() {
        $('.nav').removeClass('active');
        $('.mobile-menu-toggle').removeClass('active');
        $('body').removeClass('menu-open');
    });

    // Smooth Scrolling for Navigation Links
    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        
        if (target && target.startsWith('#')) {
            const targetElement = $(target);
            
            if (targetElement.length) {
                const headerHeight = header.outerHeight();
                const targetPosition = targetElement.offset().top - headerHeight;
                
                $('html, body').animate({
                    scrollTop: targetPosition
                }, 800, 'swing');
            } else {
                // If section doesn't exist, scroll to top
                $('html, body').animate({
                    scrollTop: 0
                }, 600);
            }
        }
    });

    // Active Navigation Link on Scroll
    function updateActiveNavLink() {
        const scrollPos = $(window).scrollTop() + header.outerHeight() + 100;
        
        $('.nav-link').each(function() {
            const link = $(this);
            const href = link.attr('href');
            
            if (href && href.startsWith('#')) {
                const section = $(href);
                
                if (section.length) {
                    const sectionTop = section.offset().top;
                    const sectionBottom = sectionTop + section.outerHeight();
                    
                    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                        $('.nav-link').removeClass('active');
                        link.addClass('active');
                    }
                }
            }
        });
        
        // If at top, highlight home link
        if ($(window).scrollTop() < 100) {
            $('.nav-link').removeClass('active');
            $('.nav-link[href="#home"]').addClass('active');
        }
    }

    // Update active link on scroll
    $(window).on('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Initial check

    // Modal Functionality
    let currentModal = null;

    function openModal(modalId) {
        currentModal = modalId;
        $(modalId).addClass('show');
        $('body').css('overflow', 'hidden');
        
        // Animate modal appearance
        $(modalId + ' .modal-content').css({
            transform: 'translateY(-50px)',
            opacity: '0'
        }).animate({
            transform: 'translateY(0)',
            opacity: '1'
        }, 300);
    }

    function closeModal() {
        if (currentModal) {
            $(currentModal + ' .modal-content').animate({
                transform: 'translateY(-50px)',
                opacity: '0'
            }, 300, function() {
                $(currentModal).removeClass('show');
                $('body').css('overflow', 'auto');
                
                // Stop video playback when closing video modal
                if (currentModal === '#videoModal') {
                    const iframe = $('#youtube-video')[0];
                    if (iframe) {
                        iframe.src = '';
                    }
                }
                
                currentModal = null;
            });
        }
    }

    // Open Contact Modal
    $('[data-action="contact"]').on('click', function() {
        openModal('#contactModal');
    });

    // Open Video Modal
    $('[data-action="video"]').on('click', function() {
        const videoId = 'XVsi2NWP6fs'; // YouTube video ID
        const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1&modestbranding=1&playsinline=1`;
        
        // Open modal first
        openModal('#videoModal');
        
        // Set video source after modal is visible
        setTimeout(function() {
            const iframe = $('#youtube-video')[0];
            if (iframe) {
                iframe.src = videoUrl;
                iframe.setAttribute('allowfullscreen', 'true');
            }
        }, 100);
    });

    // Close modal on X click
    $('.modal-close').on('click', function() {
        closeModal();
    });

    // Close modal on outside click
    $('.modal').on('click', function(e) {
        if ($(e.target).is('.modal')) {
            closeModal();
        }
    });

    // Close modal on Escape key
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && currentModal) {
            closeModal();
        }
    });

    // Form Submission
    $('.contact-form').on('submit', function(e) {
        e.preventDefault();
        
        // Show success message
        const form = $(this);
        const submitBtn = form.find('button[type="submit"]');
        const originalText = submitBtn.text();
        
        submitBtn.text('Sending...');
        submitBtn.prop('disabled', true);
        
        // Simulate form submission
        setTimeout(function() {
            submitBtn.text('Message Sent! ✓');
            submitBtn.css('background-color', '#10B981');
            
            setTimeout(function() {
                closeModal();
                submitBtn.text(originalText);
                submitBtn.prop('disabled', false);
                submitBtn.css('background-color', '');
                form[0].reset();
            }, 2000);
        }, 1500);
    });

    // Floating Icons Hover Effects
    $('.floating-icon').on('mouseenter', function() {
        $(this).css({
            transform: 'scale(1.1) translateY(-5px)',
            transition: 'transform 0.3s ease'
        });
    }).on('mouseleave', function() {
        $(this).css({
            transform: 'scale(1) translateY(0)',
        });
    });

    // Button Click Animations
    $('.btn-primary, .btn-play').on('click', function(e) {
        const button = $(this);
        button.css('transform', 'scale(0.95)');
        
        setTimeout(function() {
            button.css('transform', '');
        }, 150);
    });

    // Scroll Animation for Main Content
    function animateOnScroll() {
        $('.hero-text, .hero-image').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).css('animation', 'fadeInUp 0.6s ease');
            }
        });
    }

    // Add fadeInUp animation
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `)
        .appendTo('head');

    // Trigger scroll animation on load
    animateOnScroll();
    
    // Trigger scroll animation on scroll
    $(window).on('scroll', animateOnScroll);

    // Smooth reveal for info card
    $('.info-card').css({
        opacity: '0',
        transform: 'translateY(20px)'
    });

    setTimeout(function() {
        $('.info-card').animate({
            opacity: 1,
            transform: 'translateY(0)'
        }, 500);
    }, 300);

    // Testimonials Functionality
    const testimonials = [
        {
            name: 'Sarah Johnson',
            title: 'CEO of TechStart',
            text: 'Power has transformed our digital presence completely. Their attention to detail and innovative approach helped us achieve our goals faster than expected. The team is professional, responsive, and truly understands our vision.'
        },
        {
            name: 'Michael Chen',
            title: 'Product Manager at InnovateLab',
            text: 'Working with Power was an absolute pleasure. They delivered exceptional designs that not only looked great but also improved our user engagement significantly. Their expertise in UI/UX design is unmatched.'
        },
        {
            name: 'Ricky Aprilia',
            title: 'Founder of Varibo',
            text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
        },
        {
            name: 'Emily Rodriguez',
            title: 'Marketing Director at CreativeCorp',
            text: 'The designs Power created for us exceeded all expectations. They brought our brand to life in ways we never imagined. Their creative solutions and technical expertise made the entire process smooth and enjoyable.'
        },
        {
            name: 'David Wilson',
            title: 'CTO of DigitalFlow',
            text: 'Power\'s team is incredibly talented and professional. They took our ideas and turned them into stunning digital products. The quality of their work and their commitment to excellence is truly impressive.'
        }
    ];

    let currentTestimonialIndex = 2; // Default to Ricky Aprilia

    function updateTestimonial(index) {
        const testimonial = testimonials[index];
        const $text = $('.testimonial-text');
        const $authorName = $('.author-name');
        const $authorTitle = $('.author-title');

        // Fade out
        $text.css({
            opacity: '0',
            transform: 'translateY(-10px)'
        });
        $authorName.css({
            opacity: '0',
            transform: 'translateY(-10px)'
        });
        $authorTitle.css({
            opacity: '0',
            transform: 'translateY(-10px)'
        });

        // Update content after fade out
        setTimeout(function() {
            $text.text(testimonial.text);
            $authorName.text(testimonial.name);
            $authorTitle.text(testimonial.title);

            // Fade in
            $text.css({
                opacity: '1',
                transform: 'translateY(0)'
            });
            $authorName.css({
                opacity: '1',
                transform: 'translateY(0)'
            });
            $authorTitle.css({
                opacity: '1',
                transform: 'translateY(0)'
            });
        }, 300);
    }

    // Handle avatar clicks
    $('.avatar').on('click', function() {
        const userIndex = parseInt($(this).attr('data-user'));
        
        if (userIndex !== currentTestimonialIndex) {
            // Remove active class from all avatars
            $('.avatar').removeClass('active');
            
            // Add active class to clicked avatar
            $(this).addClass('active');
            
            // Update current index
            currentTestimonialIndex = userIndex;
            
            // Update testimonial content
            updateTestimonial(userIndex);
        }
    });
});

