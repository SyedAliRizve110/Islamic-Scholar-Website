/**
 * Shared Navigation & Layout Engine
 * Scholar Q&A Website
 * Dynamically injects standardized header and footer into mounting containers.
 */

(function () {
  'use strict';

  // Navigation Links Configuration
  const NAV_ITEMS = [
    { label: 'Home', href: 'index.html', match: ['index.html', ''] },
    { label: 'Biography', href: 'biography.html', match: ['biography.html'] },
    { label: 'Lectures', href: 'videos.html', match: ['videos.html', 'lectures.html'] },
    { label: 'Q&A', href: 'topics.html', match: ['topics.html', 'topic.html', 'question.html', 'search.html'] },
    { label: 'Ask a Question', href: 'ask.html', match: ['ask.html', 'ask-success.html'] },
    { label: 'Contact', href: 'contact.html', match: ['contact.html'] },
    { label: 'Donate', href: 'donate.html', match: ['donate.html'] }
  ];

  /**
   * Normalize a page name (handles Vercel cleanUrls without .html and trailing slashes)
   */
  function normalizePage(name) {
    return (name || '').toLowerCase().replace(/\.html$/, '');
  }

  /**
   * Determine the current page filename from window.location
   */
  function getCurrentPage() {
    const path = window.location.pathname.replace(/\/+$/, '');
    const page = path.substring(path.lastIndexOf('/') + 1);
    const normalized = normalizePage(page);
    return normalized === '' ? 'index' : normalized;
  }

  /**
   * Check whether a NAV_ITEMS entry matches the current normalized page
   */
  function isNavMatch(item, currentPage) {
    return item.match.some(m => normalizePage(m) === currentPage);
  }

  /**
   * Render and inject the shared header
   */
  function renderHeader() {
    const headerContainer = document.getElementById('site-header');
    if (!headerContainer) return;

    const currentPage = getCurrentPage();

    const navLinksHtml = NAV_ITEMS.map(item => {
      const isActive = isNavMatch(item, currentPage);
      const activeClass = isActive ? ' active' : '';
      const ariaCurrent = isActive ? ' aria-current="page"' : '';
      return `
        <li>
          <a href="${item.href}" class="nav-link${activeClass}"${ariaCurrent}>
            ${item.label}
          </a>
        </li>
      `;
    }).join('');

    const mobileOptionsHtml = NAV_ITEMS.map(item => {
      const isSelected = isNavMatch(item, currentPage) ? ' selected' : '';
      return `<option value="${item.href}"${isSelected}>${item.label}</option>`;
    }).join('');

    headerContainer.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="site-header">
        <div class="container">
          <div class="header-inner">
            <a href="index.html" class="brand" aria-label="Ayatullah Syed Sibtain Abbas Rizvi - Home">
              <span class="brand-title">Ayatullah Syed Sibtain Abbas Rizvi</span>
              <span class="brand-tagline">Questions &amp; Answers on Islamic Jurisprudence</span>
            </a>

            <div class="nav-wrapper">
              <nav id="primary-nav" class="site-nav" aria-label="Primary Navigation">
                <ul class="nav-list">
                  ${navLinksHtml}
                </ul>
              </nav>

              <div class="nav-translate-item">
                <button type="button" id="lang-toggle-btn" class="nav-lang-btn notranslate" aria-label="Switch language to Urdu">
                  اردو
                </button>
                <div id="google_translate_element" class="notranslate" style="display:none;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="mobile-nav-bar">
          <div class="container">
            <select id="mobile-nav-select" class="mobile-nav-select" aria-label="Navigate pages">
              ${mobileOptionsHtml}
            </select>
          </div>
        </div>
      </header>
    `;

    bindNavEvents();
  }

  /**
   * Bind mobile dropdown navigation events
   */
  function bindNavEvents() {
    const mobileSelect = document.getElementById('mobile-nav-select');
    if (mobileSelect) {
      mobileSelect.addEventListener('change', function () {
        if (this.value) {
          window.location.href = this.value;
        }
      });
    }
  }

  /**
   * Render and inject the shared footer
   */
  function renderFooter() {
    const footerContainer = document.getElementById('site-footer');
    if (!footerContainer) return;

    const currentYear = new Date().getFullYear();

    footerContainer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-column">
              <h3>Ayatullah Syed Sibtain Abbas Rizvi</h3>
              <p>
                Providing religious guidance and answering inquiries on Islamic jurisprudence
                for the followers of Ahlulbayt (a.s.). Residing in Qum, Iran and India.
              </p>
              <p>
                <a href="biography.html" style="color: var(--color-accent-light);">Read the scholar's biography &rarr;</a>
              </p>
            </div>

            <div class="footer-column">
              <h4>Quick Navigation</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="biography.html">Biography</a></li>
                <li><a href="videos.html">Lectures &amp; Majalis</a></li>
                <li><a href="topics.html">Browse Questions by Topic</a></li>
                <li><a href="ask.html">Send a Question</a></li>
                <li><a href="contact.html">Contact Information</a></li>
                <li><a href="donate.html">Support &amp; Donations</a></li>
              </ul>
            </div>

            <div class="footer-column" id="footer-contact-column">
              <h4>Contact &amp; Inquiries</h4>
              <p>Have an urgent religious inquiry or wish to reach out directly?</p>
              <div class="footer-contact-item">
                <span>&bull;</span>
                <a href="ask.html">Submit via Question Form</a>
              </div>
              <div class="footer-contact-item">
                <span>&bull;</span>
                <a href="contact.html">View Phone, Address &amp; Office Hours</a>
              </div>
            </div>
          </div>

          <div class="footer-lang-bar notranslate" aria-label="Language selection">
            <button type="button" class="footer-lang-link" data-lang="en">English</button>
            <span class="footer-lang-sep" aria-hidden="true">|</span>
            <button type="button" class="footer-lang-link" data-lang="ur">اردو</button>
          </div>

          <div class="footer-bottom">
            <div>
              &copy; ${currentYear} Ayatullah Syed Sibtain Abbas Rizvi. All rights reserved.
            </div>
            <div>
              Non-commercial religious guidance resource. Static &amp; privacy-focused.
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  /**
   * Load Google Translate Widget (English <-> Urdu Toggle Button)
   */
  function getCurrentLang() {
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z]{2})/);
    return match ? match[1] : 'en';
  }

  function updateLangUI(lang) {
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
      if (lang === 'ur') {
        toggleBtn.textContent = 'English';
        toggleBtn.setAttribute('aria-label', 'Switch language to English');
      } else {
        toggleBtn.textContent = 'اردو';
        toggleBtn.setAttribute('aria-label', 'Switch language to Urdu');
      }
    }

    document.querySelectorAll('.footer-lang-link').forEach(link => {
      const isCurrent = link.getAttribute('data-lang') === lang;
      link.classList.toggle('is-active', isCurrent);
      link.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
  }

  function switchLanguage(targetLang) {
    setGoogTransCookie(targetLang);
    updateLangUI(targetLang);

    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = targetLang;
      combo.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  }

  function setGoogTransCookie(targetLang) {
    const value = targetLang === 'ur' ? '/en/ur' : '/en/en';
    document.cookie = `googtrans=${value}; path=/`;
    if (window.location.hostname && window.location.hostname !== 'localhost') {
      document.cookie = `googtrans=${value}; path=/; domain=.${window.location.hostname}`;
    }
  }

  function initGoogleTranslate() {
    const toggleBtn = document.getElementById('lang-toggle-btn');
    updateLangUI(getCurrentLang());

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const nextLang = getCurrentLang() === 'ur' ? 'en' : 'ur';
        switchLanguage(nextLang);
      });
    }

    document.querySelectorAll('.footer-lang-link').forEach(link => {
      link.addEventListener('click', function () {
        const targetLang = this.getAttribute('data-lang');
        if (targetLang && targetLang !== getCurrentLang()) {
          switchLanguage(targetLang);
        }
      });
    });

    if (document.getElementById('google-translate-script')) return;

    window.googleTranslateElementInit = function () {
      if (window.google && window.google.translate && window.google.translate.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,ur',
            autoDisplay: false
          },
          'google_translate_element'
        );
      }
    };

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      renderHeader();
      renderFooter();
      initGoogleTranslate();
    });
  } else {
    renderHeader();
    renderFooter();
    initGoogleTranslate();
  }
})();

