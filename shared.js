/* ============================================================
   MISSION CHURCH AFRICA — Shared JavaScript (Light Theme)
   ============================================================ */

/* ─── NAVIGATION ─── */
function initNav() {
  const header    = document.querySelector('.nav-header');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  /* Scroll — add .scrolled class to header */
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ── HAMBURGER ──────────────────────────────────────────────
     FIX 1: stopPropagation — without this the click bubbles to
             the document listener below and closes the menu
             immediately after opening it (looks like nothing happened).
     FIX 2: The hamburger in nav-footer.js is now a <button>, so
             iOS Safari fires click on it reliably (divs need
             cursor:pointer to receive clicks on iOS).
  ──────────────────────────────────────────────────────────── */
  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation(); // ← critical fix
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  /* ── NAV LINK CLICKS ────────────────────────────────────────
     On mobile: top-level links with dropdowns toggle the
     sub-menu. Plain links close the whole menu.
  ──────────────────────────────────────────────────────────── */
  document.querySelectorAll('.nav-links > li > a').forEach(link => {
    link.addEventListener('click', (e) => {
      const li       = link.parentElement;
      const dropdown = li.querySelector('.nav-dropdown');

      if (dropdown && window.innerWidth <= 900) {
        // Toggle sub-menu, don't navigate
        e.preventDefault();
        li.classList.toggle('open');
      } else if (window.innerWidth <= 900) {
        // Plain link — close the whole menu
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  /* ── CLOSE ON OUTSIDE CLICK ─────────────────────────────────
     Fires on every document click. Returns early if menu is
     already closed so there's no unnecessary work.
  ──────────────────────────────────────────────────────────── */
  document.addEventListener('click', (e) => {
    if (!navLinks || !navLinks.classList.contains('open')) return;
    if (hamburger && hamburger.contains(e.target)) return; // handled above
    if (navLinks.contains(e.target)) return;               // click inside menu
    // Outside click — close menu
    navLinks.classList.remove('open');
    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  });

  /* ── ACTIVE LINK ────────────────────────────────────────── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ─── SCROLL REVEAL ─── */
function initReveal() {
  const els = document.querySelectorAll('.anim-up, .anim-left, .anim-right, .anim-scale');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ─── COUNTER ANIMATION ─── */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el     = e.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        let current  = 0;
        const duration = 2000;
        const step   = target / (duration / 16);
        const timer  = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.floor(current).toLocaleString() + suffix;
          if (current >= target) clearInterval(timer);
        }, 16);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

/* ─── GIVING MODAL ─── */
function initGivingModal() {
  const modal = document.getElementById('givingModal');
  if (!modal) return;
  document.querySelectorAll('[data-open-giving]').forEach(btn => {
    btn.addEventListener('click', () => modal.classList.add('open'));
  });
  document.querySelectorAll('[data-close-giving]').forEach(btn => {
    btn.addEventListener('click', () => modal.classList.remove('open'));
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('open');
  });
}

/* ─── BOOT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initCounters();
  initGivingModal();
});