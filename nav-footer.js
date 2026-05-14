// nav-footer.js — Mission Church Africa
// Only injects HTML. All event wiring lives in shared.js → initNav().

(function () {
  /* ────────────────────────────────────────
     NAV HTML
  ──────────────────────────────────────── */
  const navHTML = `
  <header class="nav-header" id="navHeader">
    <div class="nav-inner">

      <!-- LOGO -->
      <a href="index.html" class="nav-logo">
        <img src="mission (1).jpg" alt="Mission Church Africa Logo" class="nav-logo-img"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
        <div class="nav-logo-icon" style="display:none;">✝</div>
        <div class="nav-logo-text">
          <span class="nav-logo-title">Mission Church <span>Kampala</span></span>
          <span class="nav-logo-sub">Sharing· Christ</span>
        </div>
      </a>

      <!-- HAMBURGER — real <button> so iOS fires click without cursor:pointer hacks -->
      <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <!-- NAV LINKS -->
      <ul class="nav-links" id="navLinks">
        <li><a href="index.html">Home</a></li>
        <li>
          <a href="about.html">About ▾</a>
          <div class="nav-dropdown">
            <a href="about.html">Our Story</a>
            <a href="about.html#leadership">Leadership</a>
            <a href="about.html#beliefs">Beliefs</a>
          </div>
        </li>
        <li>
          <a href="services.html">Services ▾</a>
          <div class="nav-dropdown">
            <a href="services.html">Sunday Service</a>
            <a href="services.html#wednesday">Wednesday Prayer</a>
            <a href="services.html#friday">Friday Night</a>
          </div>
        </li>
        <li>
          <a href="ministries.html">Ministries ▾</a>
          <div class="nav-dropdown">
            <a href="ministries.html#youth">Youth</a>
            <a href="ministries.html#women">Women</a>
            <a href="ministries.html#men">Men</a>
            <a href="ministries.html#children">Children</a>
          </div>
        </li>
        <li><a href="sermons.html">Sermons</a></li>
        <li><a href="events.html">Events</a></li>
        <li><a href="give.html">Give</a></li>
        <li><a href="contact.html" class="nav-cta">Visit Us</a></li>
      </ul>
    </div>
  </header>`;

  /* ────────────────────────────────────────
     FOOTER HTML
  ──────────────────────────────────────── */
  const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">

        <div class="footer-brand">
          <a href="index.html" class="nav-logo" style="margin-bottom:16px;">
            <img src="mission (1).jpg" alt="Mission Church Kampala" class="nav-logo-img"
                 style="width:44px;height:44px;"
                 onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
            <div class="nav-logo-icon" style="display:none;">✝</div>
            <div class="nav-logo-text">
              <span class="nav-logo-title" style="color:white;">Mission Church <span>Kampala</span></span>
              <span class="nav-logo-sub">Sharing· Christ</span>
            </div>
          </a>
          <p>Rooted in Scripture, empowered by the Holy Spirit, and reaching every nation with the love of Christ.</p>
          <div class="footer-socials">
            <a href="#" class="social-link" title="Facebook">f</a>
            <a href="#" class="social-link" title="YouTube">▶</a>
            <a href="#" class="social-link" title="Instagram">◉</a>
            <a href="#" class="social-link" title="Twitter/X">✕</a>
            <a href="https://wa.me/256700000000" class="social-link" title="WhatsApp">💬</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="about.html">Our Story</a></li>
            <li><a href="about.html#leadership">Leadership</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="ministries.html">Ministries</a></li>
            <li><a href="sermons.html">Sermons</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><a href="events.html">Events</a></li>
            <li><a href="contact.html">Visit Us</a></li>
            <li><a href="contact.html#prayer">Prayer Requests</a></li>
            <li><a href="give.html">Give Online</a></li>
            <li><a href="contact.html#volunteer">Volunteer</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Service Times</h4>
          <ul>
            <li><a href="services.html">Sunday 8:00 AM</a></li>
            <li><a href="services.html">Sunday 10:00 AM</a></li>
            <li><a href="services.html">Sunday 12:00 PM</a></li>
            <li><a href="services.html">Wednesday 6:30 PM</a></li>
            <li><a href="services.html">Friday 7:00 PM</a></li>
          </ul>
        </div>

      </div><!-- .footer-top -->

      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Mission Church Africa. All rights reserved.</span>
        <div class="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
    </div>
  </footer>`;

  /* ────────────────────────────────────────
     INJECT — that's all this file does
  ──────────────────────────────────────── */
  const navPH    = document.getElementById('nav-placeholder');
  const footerPH = document.getElementById('footer-placeholder');
  if (navPH)    navPH.innerHTML    = navHTML;
  if (footerPH) footerPH.innerHTML = footerHTML;

})();
// All nav events (scroll, hamburger, dropdowns, active link) → shared.js initNav()