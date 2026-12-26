document.addEventListener('DOMContentLoaded', () => {
  /* 1. Navbar Scroll Shrink & Reading Progress Bar */
  const navbar = document.querySelector('.navbar');
  const progressBar = document.querySelector('.scroll-progress');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolledPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${scrolledPercent}%`;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* 2. Accessible Hamburger Menu */
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  /* 3. Scroll Reveal Observer */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* 4. Animated Stat Counters (Home Hero) */
  const counters = document.querySelectorAll('[data-target]');
  counters.forEach(counter => {
    const target = Number(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));

    const updateCounter = () => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target}${suffix}`;
      } else {
        counter.textContent = `${current}${suffix}`;
        requestAnimationFrame(updateCounter);
      }
    };
    updateCounter();
  });

  /* 5. Dynamic Discipline Filtering (Sports & Events) */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterableItems = document.querySelectorAll('[data-category]');

  if (filterButtons.length && filterableItems.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const selected = btn.getAttribute('data-filter');
        filterableItems.forEach(item => {
          const matches = selected === 'all' || item.getAttribute('data-category') === selected;
          item.style.display = matches ? '' : 'none';
          if (matches) {
            item.classList.add('visible');
          }
        });
      });
    });
  }

  /* 6. Accessible Accordion (Safety & Gear FAQ) */
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.style.maxHeight = !expanded ? `${panel.scrollHeight}px` : null;
      }
    });
  });

  /* 7. Accessible Contact Form Validation */
  const contactForm = document.getElementById('xsportsContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'fullName', errId: 'errName', check: val => val.trim().length >= 2 },
        { id: 'emailAddress', errId: 'errEmail', check: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
        { id: 'topicSelect', errId: 'errTopic', check: val => val !== '' },
        { id: 'messageBox', errId: 'errMessage', check: val => val.trim().length >= 15 }
      ];

      fields.forEach(({ id, errId, check }) => {
        const input = document.getElementById(id);
        const errorEl = document.getElementById(errId);
        if (!check(input.value)) {
          valid = false;
          input.setAttribute('aria-invalid', 'true');
          errorEl.style.display = 'block';
        } else {
          input.removeAttribute('aria-invalid');
          errorEl.style.display = 'none';
        }
      });

      const statusBox = document.getElementById('formStatus');
      if (valid) {
        statusBox.textContent = 'Thank you! Your inquiry has been received by the Elements X-Sports editorial crew. We will respond within 24 hours.';
        statusBox.className = 'form-status success';
        contactForm.reset();
      }
    });
  }

  /* 8. Interactive Mouse Spotlight & Scroll Parallax Feedback */
  const interactiveCards = document.querySelectorAll(
    '.element-card, .sport-row, .event-card, .hof-card, .timeline-card, .interactive-card'
  );

  let lastMouseX = 0;
  let lastMouseY = 0;

  const updateCardSpotlights = () => {
    interactiveCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const x = lastMouseX - rect.left;
        const y = lastMouseY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    });
  };

  document.addEventListener('mousemove', (e) => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    requestAnimationFrame(updateCardSpotlights);
  }, { passive: true });

  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateCardSpotlights);
  }, { passive: true });

  /* 9. Floating Circular Scroll Progress Orb (Back to Top) */
  const scrollOrb = document.createElement('button');
  scrollOrb.className = 'scroll-orb';
  scrollOrb.setAttribute('aria-label', 'Scroll back to top');
  scrollOrb.innerHTML = `
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="23" stroke="rgba(148,163,184,0.2)" stroke-width="2.5" fill="none"/>
      <circle id="orbProgressCircle" cx="26" cy="26" r="23" stroke="#38bdf8" stroke-width="2.5"
              stroke-dasharray="144.5" stroke-dashoffset="144.5" stroke-linecap="round" fill="none"/>
    </svg>
    <span class="scroll-orb-arrow" aria-hidden="true">&uarr;</span>
  `;
  document.body.appendChild(scrollOrb);

  const orbCircle = document.getElementById('orbProgressCircle');
  const circumference = 2 * Math.PI * 23;

  const updateScrollOrb = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    scrollOrb.classList.toggle('visible', scrollY > 240);
    if (orbCircle) {
      orbCircle.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
    }
  };

  window.addEventListener('scroll', updateScrollOrb, { passive: true });
  updateScrollOrb();

  scrollOrb.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 10. Live Character Counter & Consent Validation (Contact Page) */
  const msgBox = document.getElementById('messageBox');
  const charCounter = document.getElementById('charCounter');
  if (msgBox && charCounter) {
    msgBox.addEventListener('input', () => {
      charCounter.textContent = `${msgBox.value.length} / 600 chars`;
    });
  }

  const consentCheck = document.getElementById('consentCheck');
  const errConsent = document.getElementById('errConsent');
  if (contactForm && consentCheck && errConsent) {
    contactForm.addEventListener('submit', () => {
      if (!consentCheck.checked) {
        errConsent.style.display = 'block';
        const statusBox = document.getElementById('formStatus');
        if (statusBox) statusBox.className = 'form-status';
      } else {
        errConsent.style.display = 'none';
      }
    });
  }

  /* 11. Accessible Quick-View Lightbox Modal (Events & Hall of Fame) */
  const modal = document.getElementById('quickViewModal');
  if (modal) {
    const modalImg = document.getElementById('modalImg');
    const modalTag = document.getElementById('modalTag');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalExtra = document.getElementById('modalExtra');
    const modalClose = document.getElementById('modalCloseBtn');

    const openModal = ({ imgSrc, imgAlt, tag, title, desc, extra }) => {
      modalImg.src = imgSrc;
      modalImg.alt = imgAlt;
      modalTag.textContent = tag;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalExtra.textContent = extra;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      modalClose.focus();
    };

    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('.event-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const img = card.querySelector('img');
        openModal({
          imgSrc: img ? img.src : '',
          imgAlt: img ? img.alt : '',
          tag: card.querySelector('.event-date-tag')?.textContent || 'World Event',
          title: card.querySelector('h3')?.textContent || '',
          desc: card.querySelector('.event-body p')?.textContent || '',
          extra: card.querySelector('.event-location')?.textContent || ''
        });
      });
    });

    document.querySelectorAll('.hof-card').forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        openModal({
          imgSrc: img ? img.src : '',
          imgAlt: img ? img.alt : '',
          tag: card.querySelector('.hof-discipline')?.textContent || 'Hall of Fame',
          title: card.querySelector('h3')?.textContent || '',
          desc: card.querySelector('.hof-details p')?.textContent || '',
          extra: card.querySelector('.hof-record')?.textContent || ''
        });
      });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }
});

/* 12. Live Event Countdown (Events Page) */
(function initCountdown() {
  const container = document.getElementById('eventCountdown');
  if (!container) return;

  const targetDateStr = container.getAttribute('data-target-date');
  const targetTime = new Date(targetDateStr).getTime();

  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMinutes');
  const sEl = document.getElementById('cdSeconds');

  const pad = (n) => String(n).padStart(2, '0');

  const updateTimer = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      dEl.textContent = '00';
      hEl.textContent = '00';
      mEl.textContent = '00';
      sEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  };

  updateTimer();
  setInterval(updateTimer, 1000);
})();