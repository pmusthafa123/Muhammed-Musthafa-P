/* =========================================================
   MUSTHAFA X — INTERACTIVE PORTFOLIO CONTROLLER
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------
     1. Sticky Header State & Scroll Spy
     ------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    let currentId = '';
    const scrollMarker = window.scrollY + 180;
    sections.forEach((sec) => {
      if (scrollMarker >= sec.offsetTop && scrollMarker < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('is-active', target === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------
     2. Mobile Drawer Navigation
     ------------------------------------------------------- */
  const setDrawerOpen = (isOpen) => {
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileDrawer.classList.contains('is-open');
    setDrawerOpen(isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* -------------------------------------------------------
     3. IntersectionObserver Scroll Reveals
     ------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------
     4. Subtle Cursor Spotlight on Skill Cards & Portrait Tilt
     ------------------------------------------------------- */
  const spotlightCards = document.querySelectorAll('[data-spotlight]');
  spotlightCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  const tiltEl = document.querySelector('[data-tilt]');
  if (tiltEl && window.matchMedia('(pointer: fine)').matches) {
    tiltEl.addEventListener('mousemove', (e) => {
      const rect = tiltEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltEl.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    tiltEl.addEventListener('mouseleave', () => {
      tiltEl.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* -------------------------------------------------------
     5. Creative Projects Filter & Lightbox Modal
     ------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // Lightbox Controller
  const lightbox = document.getElementById('project-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCat = document.getElementById('lightbox-cat');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbTools = document.getElementById('lightbox-tools');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let activeVisibleCards = projectCards;
  let currentCardIndex = 0;

  const openModal = (modalEl) => {
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  const populateLightbox = (card) => {
    lbImg.src = card.dataset.img;
    lbImg.alt = card.dataset.title;
    lbCat.textContent = card.dataset.catLabel;
    lbTitle.textContent = card.dataset.title;
    lbDesc.textContent = card.dataset.desc;
    lbTools.textContent = card.dataset.tools;
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      activeVisibleCards = projectCards.filter((c) => !c.classList.contains('is-hidden'));
      currentCardIndex = activeVisibleCards.indexOf(card);
      populateLightbox(card);
      openModal(lightbox);
    });
  });

  lbPrev?.addEventListener('click', () => {
    if (!activeVisibleCards.length) return;
    currentCardIndex = (currentCardIndex - 1 + activeVisibleCards.length) % activeVisibleCards.length;
    populateLightbox(activeVisibleCards[currentCardIndex]);
  });

  lbNext?.addEventListener('click', () => {
    if (!activeVisibleCards.length) return;
    currentCardIndex = (currentCardIndex + 1) % activeVisibleCards.length;
    populateLightbox(activeVisibleCards[currentCardIndex]);
  });

  /* -------------------------------------------------------
     6. Featured Case Study Modal
     ------------------------------------------------------- */
  const featuredBtn = document.getElementById('open-featured-modal');
  const featuredModal = document.getElementById('featured-modal');

  featuredBtn?.addEventListener('click', () => openModal(featuredModal));

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      if (mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    }
    if (lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') lbPrev.click();
      if (e.key === 'ArrowRight') lbNext.click();
    }
  });

  /* -------------------------------------------------------
     7. Copy-to-Clipboard Contact Buttons
     ------------------------------------------------------- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1500);
      }
    });
  });

  /* -------------------------------------------------------
     8. Contact Form Submission Feedback
     ------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please complete your name, email address, and project details.';
      formStatus.className = 'form-status is-error';
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status is-error';
      return;
    }

    formStatus.textContent = `Thank you, ${name}! Your inquiry for Musthafa X has been prepared.`;
    formStatus.className = 'form-status is-success';
    contactForm.reset();
  });
});
