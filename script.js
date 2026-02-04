/* =============================================
   PERSONAL PORTFOLIO — Task 04
   js/script.js

   FEATURES
   1.  Navbar: transparent → white on scroll
   2.  Navbar: active link highlights current section
   3.  Mobile hamburger menu toggle
   4.  Skill bars animate width when scrolled into view
   5.  Project cards & other elements fade-in on scroll
   6.  Contact form demo submit handler
   ============================================= */

/* Run everything after the DOM is fully parsed */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Cache DOM references ── */
  const navbar      = document.getElementById('navbar');
  const navLinks    = document.getElementById('navLinks');
  const hamburger   = document.getElementById('hamburger');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('.section');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');


  /* ─────────────────────────────────────────────
     1. NAVBAR SCROLL EFFECT
     Adds .scrolled class after 60 px of scroll.
     CSS handles the colour / shadow transition.
     ───────────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  /* ─────────────────────────────────────────────
     2. ACTIVE NAV LINK ON SCROLL
     An IntersectionObserver watches each section.
     When a section enters the top 40 % of the
     viewport its matching nav link gets .active.
     ───────────────────────────────────────────── */
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        // Remove active from every link
        allNavLinks.forEach(l => l.classList.remove('active'));

        // Find the link whose href matches this section's id
        const id   = entry.target.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) link.classList.add('active');
      });
    },
    {
      root:       null,
      rootMargin: '-40% 0px -50% 0px',   /* shrink viewport detection zone */
      threshold:  0
    }
  );

  sections.forEach(s => activeObserver.observe(s));


  /* ─────────────────────────────────────────────
     3. MOBILE HAMBURGER TOGGLE
     Toggles .is-open on both the button (X anim)
     and the nav-links panel (slide-in).
     Clicking any link also closes the panel.
     ───────────────────────────────────────────── */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });

  // Close panel when a nav link is clicked
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      navLinks.classList.remove('is-open');
    });
  });


  /* ─────────────────────────────────────────────
     4. SKILL BAR ANIMATION
     Each .skill-bar has a data-width attribute
     (e.g. "88").  When the bar enters the viewport
     we set its CSS width to that value so the
     CSS transition animates the fill smoothly.
     ───────────────────────────────────────────── */
  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar     = entry.target;
          const target  = bar.getAttribute('data-width'); // e.g. "88"
          bar.style.width = target + '%';                 // triggers CSS transition

          // Stop watching – we only want to animate once
          skillObserver.unobserve(bar);
        }
      });
    },
    {
      root:       null,
      rootMargin: '0px 0px -40px 0px',  /* fire a bit before bottom edge */
      threshold:  0.15                   /* 15 % of bar visible          */
    }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));


  /* ─────────────────────────────────────────────
     5. SCROLL-REVEAL (fade-in on scroll)
     Works on two kinds of elements:
       a) .project-card   – already has opacity:0 in CSS
       b) .reveal         – generic utility class

     Project cards get a staggered delay so they
     pop in one after another across the grid.
     ───────────────────────────────────────────── */

  // ── a) Project cards ──
  const projectCards = document.querySelectorAll('.project-card');

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  // Add staggered transition-delay (0 ms, 150 ms, 300 ms …)
  projectCards.forEach((card, i) => {
    card.style.transitionDelay = (i * 0.15) + 's';
    cardObserver.observe(card);
  });

  // ── b) Generic .reveal elements ──
  // Add the class to About and Contact children dynamically
  const revealTargets = [
    document.querySelector('.about-bio'),
    document.querySelector('.about-details'),
    document.querySelector('.contact-info'),
    document.querySelector('.contact-form')
  ];

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el, i) => {
    if (!el) return;                          // safety check
    el.classList.add('reveal');               // add base hidden state
    el.style.transitionDelay = (i % 2) * 0.15 + 's';  // slight stagger per pair
    revealObserver.observe(el);
  });


  /* ─────────────────────────────────────────────
     6. CONTACT FORM — DEMO HANDLER
     Prevents page reload, shows a success message
     for 3 seconds, then resets the form.
     ───────────────────────────────────────────── */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();                          // no page reload

    // Hide the submit button, show success text
    const submitBtn = contactForm.querySelector('.btn-primary');
    submitBtn.style.display    = 'none';
    formSuccess.style.display  = 'block';

    // After 3 s: reset everything
    setTimeout(() => {
      contactForm.reset();                       // clear inputs
      submitBtn.style.display   = 'block';       // show button again
      formSuccess.style.display = 'none';        // hide success msg
    }, 3000);
  });

});  /* end DOMContentLoaded */
