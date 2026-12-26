(() => {
  const menuToggle = document.querySelector('#menuToggle');
  const mainNav = document.querySelector('#mainNav');
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const backToTop = document.querySelector('#backToTop');

  menuToggle?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));
  }

  const stat = document.querySelector('[data-count]');
  let countStarted = false;
  const animateCount = () => {
    if (!stat || countStarted) return;
    countStarted = true;
    const target = Number(stat.dataset.count || 0);
    const start = performance.now();
    const duration = 1700;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      stat.textContent = Math.floor(target * eased).toLocaleString('en-US');
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (stat && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        animateCount();
        countObserver.disconnect();
      }
    }, { threshold: 0.3 });
    countObserver.observe(stat);
  } else animateCount();

  const reviewsGrid = document.querySelector('#reviewsGrid');
  const reviewCount = document.querySelector('#reviewCount');
  let activeReview = 0;
  const renderReview = () => {
    if (!reviewsGrid || !reviewCount) return;
    reviewsGrid.classList.remove('show-second', 'show-third');
    if (activeReview === 1) reviewsGrid.classList.add('show-second');
    if (activeReview === 2) reviewsGrid.classList.add('show-third');
    reviewCount.innerHTML = `0${activeReview + 1} <i>/</i> 03`;
    const cards = [...reviewsGrid.children];
    cards.forEach((card, index) => {
      card.style.display = window.matchMedia('(min-width: 761px)').matches ? 'block' : (index === activeReview ? 'block' : 'none');
    });
  };
  document.querySelector('#reviewPrev')?.addEventListener('click', () => {
    activeReview = (activeReview + 2) % 3;
    renderReview();
  });
  document.querySelector('#reviewNext')?.addEventListener('click', () => {
    activeReview = (activeReview + 1) % 3;
    renderReview();
  });
  window.addEventListener('resize', renderReview);
  renderReview();

  const dateInput = document.querySelector('#visitDate');
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localDate;
  }

  const form = document.querySelector('#appointmentForm');
  const feedback = document.querySelector('#formFeedback');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const petName = String(formData.get('petName') || 'your pet').trim();
    feedback.textContent = `Thanks! Your appointment request for ${petName} is ready. This demo does not send it to a clinic.`;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    form.reset();
    if (dateInput) {
      const now = new Date();
      dateInput.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }
  });

  document.querySelectorAll('.faq-list details').forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        document.querySelectorAll('.faq-list details').forEach(other => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });

  const toggleTopButton = () => backToTop?.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', toggleTopButton, { passive: true });
  toggleTopButton();
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Keep missing network photos from leaving an empty box: use the visual area and alt text remain accessible.
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.classList.add('image-unavailable');
      img.style.opacity = '0';
      const parent = img.parentElement;
      if (parent && !parent.querySelector('.image-fallback')) {
        const fallback = document.createElement('div');
        fallback.className = 'image-fallback';
        fallback.innerHTML = '<span>✿</span><small>pet care, with love</small>';
        parent.appendChild(fallback);
      }
    }, { once: true });
  });
})();
