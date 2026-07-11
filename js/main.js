/* ============================================
   Main JavaScript — CeCe Grant Campaign
   ============================================ */

(function () {
  'use strict';

  // --- Mobile nav toggle ---
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navMenu.classList.toggle('is-open');
    });

    navMenu.querySelectorAll('.navbar__link').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
      });
    });
  }

  // --- Fade-in sections on scroll ---
  var sections = document.querySelectorAll('.about, .office, .priorities, .get-involved');

  sections.forEach(function (section) {
    section.classList.add('fade-in-section');
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  } else {
    sections.forEach(function (section) {
      section.classList.add('is-visible');
    });
  }

  // --- Phone number auto-format (xxx-xxx-xxxx) ---
  var phoneInput = document.getElementById('phone-input');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var digits = this.value.replace(/\D/g, '');
      if (digits.length <= 3) {
        this.value = digits;
      } else if (digits.length <= 6) {
        this.value = digits.slice(0, 3) + '-' + digits.slice(3);
      } else {
        this.value = digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6, 10);
      }
    });
  }

  // --- Get Involved form AJAX submit ---
  var form = document.getElementById('get-involved-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          form.style.display = 'none';
          document.getElementById('get-involved-thanks').style.display = 'block';
        } else {
          alert('Something went wrong. Please try again.');
        }
      }).catch(function () {
        alert('Something went wrong. Please try again.');
      });
    });
  }

})();
