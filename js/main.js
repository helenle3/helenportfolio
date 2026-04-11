document.addEventListener('DOMContentLoaded', () => {

  // ===== Sub-tab switching (Projects page) =====
  const subTabs = document.querySelectorAll('.sub-tab');
  const tabContents = document.querySelectorAll('.tab-content');

  subTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      subTabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // ===== Mobile nav toggle =====
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // ===== Typing effect on hero name =====
  const typedEl = document.getElementById('typed-name');
  if (typedEl) {
    const lines = [
      { text: 'HELEN', cls: '' },
      { text: 'LE', cls: 'accent' }
    ];
    let lineIdx = 0;
    let charIdx = 0;
    let currentSpan = null;

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    typedEl.appendChild(cursor);

    function typeNext() {
      if (lineIdx >= lines.length) {
        // Done typing — remove cursor after a pause
        setTimeout(() => cursor.style.display = 'none', 2000);
        return;
      }

      const line = lines[lineIdx];

      if (charIdx === 0) {
        // Start a new line
        if (lineIdx > 0) {
          typedEl.insertBefore(document.createElement('br'), cursor);
        }
        currentSpan = document.createElement('span');
        if (line.cls) currentSpan.className = line.cls;
        typedEl.insertBefore(currentSpan, cursor);
      }

      if (charIdx < line.text.length) {
        currentSpan.textContent += line.text[charIdx];
        charIdx++;
        setTimeout(typeNext, 100);
      } else {
        lineIdx++;
        charIdx = 0;
        setTimeout(typeNext, 300);
      }
    }

    // Start after a brief delay
    setTimeout(typeNext, 600);
  }

  // ===== Fade-in on scroll (Intersection Observer) =====
  const fadeEls = document.querySelectorAll('.fade-in, .fade-in-children');

  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    fadeEls.forEach(el => observer.observe(el));
  }

  // ===== Fade-in for project items on Projects page =====
  const projectItems = document.querySelectorAll('.project-item');
  if (projectItems.length > 0) {
    const projObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          projObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    projectItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(30px)';
      item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      projObserver.observe(item);
    });
  }

});
