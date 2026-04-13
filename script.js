/* ============================================================
   MIA.dev — Portfolio JavaScript
   Muhammad Ibtisam Ariz
   File: script.js
   ============================================================ */

/* ============================================================
   1. CUSTOM CURSOR
   Smooth-following dot + ring cursor that replaces the default
   ============================================================ */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

let mx = 0, my = 0;   // mouse position (immediate)
let rx = 0, ry = 0;   // ring position  (lerped / smoothed)

// Track mouse position
document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

// Enlarge ring on interactive elements
document.querySelectorAll('a, button, [onclick]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width       = '54px';
    ring.style.height      = '54px';
    ring.style.borderColor = 'var(--accent2)';
    ring.style.opacity     = '1';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width       = '36px';
    ring.style.height      = '36px';
    ring.style.borderColor = 'var(--accent)';
    ring.style.opacity     = '0.6';
  });
});

// Animation loop — dot snaps, ring lerps (smooth lag)
(function animateCursor() {
  // Dot: instant
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';

  // Ring: smooth follow (0.12 = lerp factor, increase for faster follow)
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';

  requestAnimationFrame(animateCursor);
})();


/* ============================================================
   2. EXPERIENCE ACCORDION
   Click a job card to expand / collapse its details
   ============================================================ */
function toggleExp(item) {
  const body   = item.querySelector('.exp-body');
  const isOpen = item.classList.contains('open');

  // Close all open items first
  document.querySelectorAll('.exp-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.exp-body').classList.remove('open');
  });

  // If the clicked item was closed, open it
  if (!isOpen) {
    item.classList.add('open');
    body.classList.add('open');
  }
}


/* ============================================================
   3. SCROLL FADE-IN ANIMATIONS
   Elements with class .fade-in become visible as they scroll into view
   ============================================================ */
const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08 }   // trigger when 8% of element is visible
);

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));


/* ============================================================
   4. ACTIVE NAVIGATION HIGHLIGHTING
   Highlights the nav link that matches the current section in view
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach(section => {
    // 130px offset accounts for the fixed navbar height
    if (window.scrollY >= section.offsetTop - 130) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === '#' + currentSection
    );
  });
});
