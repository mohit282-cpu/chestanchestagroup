/* ==========================================================================
   Chesta & Chesta — Travel & Tourism Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initScrollReveal();
  initGalleryFilterAndLightbox();
  initAccordions();
  initQuickTripForm();
  initContactForm();
  initPreselectedService();
});

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileDrawer() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

function initGalleryFilterAndLightbox() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-item]'));

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        galleryItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          const match = category === 'all' || itemCat === category;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  const lightbox = document.querySelector('[data-lightbox]');
  if (!lightbox || !galleryItems.length) return;

  const lbImg = lightbox.querySelector('[data-lb-img]');
  const lbTitle = lightbox.querySelector('[data-lb-title]');
  const lbMeta = lightbox.querySelector('[data-lb-meta]');
  const lbDesc = lightbox.querySelector('[data-lb-desc]');
  const closeBtn = lightbox.querySelector('[data-lb-close]');
  const prevBtn = lightbox.querySelector('[data-lb-prev]');
  const nextBtn = lightbox.querySelector('[data-lb-next]');

  let currentIndex = 0;

  const visibleItems = () => galleryItems.filter((item) => !item.classList.contains('is-hidden'));

  const openLightbox = (index) => {
    const items = visibleItems();
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const img = item.querySelector('img');

    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = item.getAttribute('data-title') || '';
    lbMeta.textContent = item.getAttribute('data-meta') || '';
    lbDesc.textContent = item.getAttribute('data-desc') || '';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const items = visibleItems();
      const idx = items.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => openLightbox(currentIndex - 1));
  nextBtn?.addEventListener('click', () => openLightbox(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
}

function initAccordions() {
  const triggers = document.querySelectorAll('[data-accordion-trigger]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

function initQuickTripForm() {
  const form = document.querySelector('[data-quick-trip-form]');
  if (!form) return;

  const destInput = form.querySelector('#quick-dest');
  form.querySelectorAll('[data-dest-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (destInput) destInput.value = chip.getAttribute('data-dest-chip') || '';
      destInput?.focus();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = destInput?.value.trim() || '';
    const type = form.querySelector('#quick-service')?.value || 'Custom Tour Packages';
    const params = new URLSearchParams();
    if (dest) params.set('destination', dest);
    if (type) params.set('service', type);
    window.location.href = `contact.html?${params.toString()}`;
  });
}

function initPreselectedService() {
  const serviceSelect = document.querySelector('#contact-service');
  const destInput = document.querySelector('#contact-destination');
  if (!serviceSelect && !destInput) return;

  const params = new URLSearchParams(window.location.search);
  const service = params.get('service');
  const destination = params.get('destination');

  if (service && serviceSelect) {
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === service.toLowerCase()
    );
    if (match) serviceSelect.value = match.value;
  }
  if (destination && destInput) {
    destInput.value = destination;
  }
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('[data-form-status]');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contact-name')?.value.trim();
    const email = form.querySelector('#contact-email')?.value.trim();
    const service = form.querySelector('#contact-service')?.value;
    const destination = form.querySelector('#contact-destination')?.value.trim() || 'your chosen destination';

    if (!name || !email) {
      status.classList.add('is-visible');
      status.innerHTML = '<strong>Please complete required fields:</strong> Enter your name and email address to preview your inquiry.';
      return;
    }

    status.classList.add('is-visible');
    status.innerHTML = `
      <strong>Demo Inquiry Received — Thank you, ${escapeHtml(name)}!</strong><br>
      We captured your interest in <em>${escapeHtml(service || 'Travel & Tourism')}</em> for <em>${escapeHtml(destination)}</em>.
      Since this is a front-end demo site, no backend email was sent — connect a form endpoint or call us directly at
      <a href="tel:+971567499580" style="text-decoration:underline;font-weight:600;">+971 56 749 9580</a>.
    `;
    form.reset();
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
