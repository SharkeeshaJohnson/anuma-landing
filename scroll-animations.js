/**
 * Anuma Landing Page - Scroll Animations
 * GSAP ScrollTrigger based animations for an immersive "entering your space" experience
 */

(function() {
  'use strict';

  // Wait for DOM and GSAP to be ready
  function init() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Respect reduced motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize all animations
    initHeroAnimations();
    initFeaturesAnimations();
    initPricingAnimations();
    initBlogAnimations();
    initWaitlistAnimations();
  }

  /**
   * Hero Section Animations
   * - Headline lines parallax at different speeds (creates depth illusion)
   * - Video scales up subtly (drawing user in)
   */
  function initHeroAnimations() {
    const heroLines = document.querySelectorAll('.hero-line');
    const heroVideo = document.querySelector('.hero-video');
    const heroSection = document.querySelector('.hero');

    if (!heroSection) return;

    // Set initial states for hero lines
    gsap.set(heroLines, {
      opacity: 0,
      y: 60
    });

    // Animate hero lines on load with stagger
    gsap.to(heroLines, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.15,
      delay: 0.3
    });

    // Video scale and reveal animation
    if (heroVideo) {
      // Set initial state - anchor to left so it aligns with headline
      gsap.set(heroVideo, {
        scale: 0.95,
        opacity: 0,
        y: 30,
        transformOrigin: 'left top'
      });

      // Animate video on load
      gsap.to(heroVideo, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
        delay: 0.5
      });
    }
  }

  /**
   * Features Section Animations
   * - Section header fades in
   */
  function initFeaturesAnimations() {
    const featuresSection = document.querySelector('.features');
    const featuresHeader = document.querySelector('.features-header');
    const featuresHeadline = document.querySelector('.features-headline');
    const featuresBody = document.querySelector('.features-body');

    if (!featuresSection) return;

    // Features header animation
    if (featuresHeadline) {
      gsap.set(featuresHeadline, {
        opacity: 0,
        y: 60
      });

      gsap.to(featuresHeadline, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featuresHeader,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    if (featuresBody) {
      gsap.set(featuresBody, {
        opacity: 0,
        y: 40
      });

      gsap.to(featuresBody, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: featuresHeader,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });
    }

  }

  /**
   * Pricing Section Animations
   * - Header fades in
   * - Cards fade in with stagger
   */
  function initPricingAnimations() {
    const pricingSection = document.querySelector('.pricing');
    const pricingHeadline = document.querySelector('.pricing-headline');
    const pricingBody = document.querySelector('.pricing-body');
    const pricingCards = document.querySelectorAll('.pricing-card');

    if (!pricingSection) return;

    // Pricing headline animation
    if (pricingHeadline) {
      gsap.set(pricingHeadline, {
        opacity: 0,
        y: 40
      });

      gsap.to(pricingHeadline, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: pricingSection,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    // Pricing body animation
    if (pricingBody) {
      gsap.set(pricingBody, {
        opacity: 0,
        y: 30
      });

      gsap.to(pricingBody, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: pricingSection,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    // Pricing cards animation
    if (pricingCards.length) {
      gsap.set(pricingCards, {
        opacity: 0,
        y: 30
      });

      gsap.to(pricingCards, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: pricingSection,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }

  /**
   * Blog Section Animations
   * - Headline fades in on scroll
   */
  function initBlogAnimations() {
    const blogSection = document.querySelector('.blog-section');
    const blogHeadline = document.querySelector('.blog-headline');

    if (!blogSection) return;

    // Blog headline reveal
    if (blogHeadline) {
      gsap.set(blogHeadline, {
        opacity: 0,
        y: 50
      });

      gsap.to(blogHeadline, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: blogSection,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }

  /**
   * Waitlist Section Animations
   * - Simple fade in on scroll
   */
  function initWaitlistAnimations() {
    const waitlistSection = document.querySelector('.waitlist');
    const waitlistContent = document.querySelector('.waitlist-content');

    if (!waitlistSection || !waitlistContent) return;

    gsap.set(waitlistContent, {
      opacity: 0,
      y: 40
    });

    gsap.to(waitlistContent, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: waitlistSection,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
