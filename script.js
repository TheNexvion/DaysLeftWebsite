/**
 * Days Left — Official Website JavaScript
 * Pure Vanilla JavaScript • Fast & Accessible
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu');
  const menuIcon = mobileToggle ? mobileToggle.querySelector('.icon-menu') : null;
  const closeIcon = mobileToggle ? mobileToggle.querySelector('.icon-close') : null;
  const mobileLinks = mobileDrawer ? mobileDrawer.querySelectorAll('a') : [];
  const currentYearSpan = document.getElementById('current-year');

  // --- Dynamic Year ---
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --- Navbar Scroll Shadow ---
  const handleScroll = () => {
    if (window.scrollY > 15) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // --- Mobile Drawer Toggle ---
  let isMenuOpen = false;

  const toggleMenu = (open) => {
    isMenuOpen = typeof open === 'boolean' ? open : !isMenuOpen;
    
    if (mobileDrawer) {
      if (isMenuOpen) {
        mobileDrawer.classList.add('open');
        mobileToggle?.setAttribute('aria-expanded', 'true');
        if (menuIcon && closeIcon) {
          menuIcon.style.display = 'none';
          closeIcon.style.display = 'block';
        }
      } else {
        mobileDrawer.classList.remove('open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
        if (menuIcon && closeIcon) {
          menuIcon.style.display = 'block';
          closeIcon.style.display = 'none';
        }
      }
    }
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Close mobile menu when clicking any link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (isMenuOpen && mobileDrawer && !mobileDrawer.contains(e.target) && !mobileToggle?.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      toggleMenu(false);
      mobileToggle?.focus();
    }
  });

  // --- Active Nav Link on Scroll (IntersectionObserver) ---
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentId}`) {
              link.classList.add('active');
            } else if (link.getAttribute('href')?.startsWith('#')) {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }
});
