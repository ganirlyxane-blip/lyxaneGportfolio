/**
 * Lyxane C Ganir | Digital Portfolio - Javascript Logic
 * Vanilla JavaScript implementation for interactive components, animations, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. LOADING SCREEN
     ========================================================================== */
  const loader = document.getElementById('loader');
  
  // Disable scroll while loading
  document.body.style.overflow = 'hidden';

  window.addEventListener('load', () => {
    // Artificial delay for futuristic setup visualization
    setTimeout(() => {
      loader.classList.add('fade-out');
      document.body.style.overflow = ''; // Restore scroll
    }, 1200);
  });

  // Fallback in case window load event doesn't fire (e.g. cached resources)
  setTimeout(() => {
    if (!loader.classList.contains('fade-out')) {
      loader.classList.add('fade-out');
      document.body.style.overflow = '';
    }
  }, 3000);


  /* ==========================================================================
     2. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && sidebar) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      sidebar.classList.toggle('open');
    });

    // Close drawer when a nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        sidebar.classList.remove('open');
      });
    });

    // Close drawer when clicking outside the sidebar on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 991) {
        if (!sidebar.contains(e.target) && !navToggle.contains(e.target) && sidebar.classList.contains('open')) {
          navToggle.classList.remove('open');
          sidebar.classList.remove('open');
        }
      }
    });
  }


  /* ==========================================================================
     3. TYPING EFFECT (Hero Header)
     ========================================================================== */
  const typingTarget = document.getElementById('typing-text');
  const words = [
    "IT Specialist.",
    "Web Developer.",
    "Network Associate.",
    "Database Designer."
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typingTarget.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster deleting speed
    } else {
      // Add character
      typingTarget.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Default typing speed
    }

    // Word completed typing
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 1500; // Pause at full word
    } 
    // Word fully cleared
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length; // Loop word list
      typingSpeed = 500; // Small pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typingTarget) {
    typeEffect();
  }


  /* ==========================================================================
     4. SCROLL REVEAL & CORE INTERACTION METRICS ANIMATION
     ========================================================================== */
  const revealElements = document.querySelectorAll('.section-reveal');
  const progressBars = document.querySelectorAll('.progress-bar');
  const radialProgresses = document.querySelectorAll('.radial-progress');
  const skillPercentages = document.querySelectorAll('.skill-percentage');

  // Trigger progress bar widths
  function triggerLinearSkills() {
    progressBars.forEach(bar => {
      const targetPercent = bar.getAttribute('data-progress');
      if (targetPercent) {
        bar.style.width = targetPercent;
      }
    });
  }

  // Animate skill percentage counters
  function animateCounters() {
    skillPercentages.forEach(percentageEl => {
      if (percentageEl.classList.contains('counted')) return;
      
      const targetValue = parseInt(percentageEl.textContent);
      let currentValue = 0;
      const duration = 1200; // ms
      const increment = targetValue / (duration / 16); // ~60fps
      
      const counterTimer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          percentageEl.textContent = targetValue + '%';
          percentageEl.classList.add('counted');
          clearInterval(counterTimer);
        } else {
          percentageEl.textContent = Math.floor(currentValue) + '%';
        }
      }, 16);
    });
  }

  // Trigger radial progress circles
  function triggerRadialSkills() {
    radialProgresses.forEach(circle => {
      const targetOffset = circle.getAttribute('data-dashoffset');
      if (targetOffset) {
        circle.style.strokeDashoffset = targetOffset;
      }
    });
  }

  // Section observer for scroll reveals
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If technical skills section was scrolled to, trigger bar loaders
        if (entry.target.id === 'skills') {
          triggerLinearSkills();
          triggerRadialSkills();
          animateCounters();
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15 // Trigger when 15% visible
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==========================================================================
     5. ACTIVE NAVIGATION ELEMENT TRACKING (Scrollspy)
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.sidebar-nav .nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // Anchor offset padding

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
          item.classList.add('active');
        }
      });
    }
  });


  /* ==========================================================================
     6. CERTIFICATE MASONRY GRID MOCK FILTER
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button states
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      certCards.forEach(card => {
        // Show all
        if (filterValue === 'all') {
          card.classList.remove('hidden');
        } 
        // Filter by category class match
        else {
          if (card.classList.contains(filterValue)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });


  /* ==========================================================================
     7. CONTACT FORM VALIDATION & SIMULATED TRANSMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve field elements
      const nameVal = document.getElementById('form-name').value.trim();
      const emailVal = document.getElementById('form-email').value.trim();
      const subjectVal = document.getElementById('form-subject').value.trim();
      const messageVal = document.getElementById('form-message').value.trim();

      // Client-side validations
      if (!nameVal || !emailVal || !subjectVal || !messageVal) {
        showFormFeedback("Please fill out all fields.", "error");
        return;
      }

      // Email formatting verification
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showFormFeedback("Please input a valid email address structure.", "error");
        return;
      }

      // Form transmission animation triggers
      setFormLoadingState(true);

      // Simulating API dispatch lifecycle
      setTimeout(() => {
        setFormLoadingState(false);
        showFormFeedback("Message transmitted successfully. Response will be dispatched to your email.", "success");
        contactForm.reset();
        
        // Hide success alert banner after brief timeout
        setTimeout(() => {
          formFeedback.classList.add('hidden');
          formFeedback.className = 'form-feedback';
        }, 5000);

      }, 1800);
    });
  }

  function setFormLoadingState(isLoading) {
    if (isLoading) {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-text').classList.add('hidden');
      submitBtn.querySelector('.spinner').classList.remove('hidden');
      formFeedback.classList.add('hidden');
    } else {
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').classList.remove('hidden');
      submitBtn.querySelector('.spinner').classList.add('hidden');
    }
  }

  function showFormFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.classList.remove('hidden');
  }


  /* ==========================================================================
     8. BACK-TO-TOP DYNAMIC ANCHOR
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    // Show after scrolling 400px down
    if (window.scrollY >= 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
