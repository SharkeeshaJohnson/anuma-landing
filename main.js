/**
 * Anuma Landing Page - JavaScript
 * Minimal interactions for header scroll, countdown timer, and mobile menu
 */

(function() {
  'use strict';

  // DOM Elements
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const announcementBar = document.querySelector('.announcement-bar');

  // Header scroll behavior - swap logo when past hero section
  // Hide announcement bar when past hero headline
  function handleScroll() {
    const heroHeadline = document.querySelector('.hero-headline');
    const headlineMidpoint = heroHeadline ? heroHeadline.offsetTop + (heroHeadline.offsetHeight / 2) : 200;

    // Hide announcement bar and swap logo when scrolling halfway through headline
    if (window.scrollY > headlineMidpoint) {
      header.classList.add('scrolled');
      if (announcementBar) {
        announcementBar.classList.add('hidden');
      }
    } else {
      header.classList.remove('scrolled');
      if (announcementBar) {
        announcementBar.classList.remove('hidden');
      }
    }
  }

  // Mobile menu toggle
  function toggleMobileMenu() {
    mobileMenuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  }

  // Close mobile menu when clicking a link
  function closeMobileMenu() {
    mobileMenuBtn.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Countdown Timer
  function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    // Set target date (30 days from now - adjust as needed)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    function updateCountdown() {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Update immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Smooth scroll for anchor links
  function handleAnchorClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMobileMenu();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  // Initialize
  function init() {
    // Scroll listener (throttled via passive)
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    // Mobile menu
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Mobile nav links
    const mobileNavLinks = mobileNav?.querySelectorAll('a');
    mobileNavLinks?.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // Initialize countdown
    initCountdown();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
