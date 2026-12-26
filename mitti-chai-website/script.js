/* Mitti & Chai — accessible navigation, persistent demo cart, reviews and email actions. */
(() => {
  'use strict';

  const products = {
    masala: { name: 'Classic Masala', price: 349, note: 'Bold · Spiced · Familiar', category: 'SPICED BLEND', weight: '100g', image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=1100&q=88', fallback: 'assets/masala-fallback.svg', alt: 'A freshly brewed cup of classic masala chai', description: 'A familiar, full-bodied chai with warming spice notes. Made for slow mornings, long conversations and the everyday comfort of a proper cup.', tasting: 'Warming · Full-bodied · Aromatic', brew: 'Bring water and milk to a gentle boil with the blend. Simmer to your preferred strength, strain and serve hot.' },
    kahwa: { name: 'Kashmiri Kahwa', price: 429, note: 'Floral · Delicate · Warm', category: 'FLORAL BLEND', weight: '100g', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1100&q=88', fallback: 'assets/kahwa-fallback.svg', alt: 'A golden cup of Kashmiri kahwa', description: 'A delicate, fragrant cup inspired by the gentle ritual of kahwa. Light, soothing and lovely for a quiet pause in the day.', tasting: 'Floral · Delicate · Gentle', brew: 'Steep the blend in freshly boiled water for 3–4 minutes. Strain and serve warm. Adjust the steeping time to taste.' },
    elaichi: { name: 'Elaichi Chai', price: 379, note: 'Sweet · Fragrant · Soft', category: 'CLASSIC BLEND', weight: '100g', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1100&q=88', fallback: 'assets/elaichi-fallback.svg', alt: 'A cup of fragrant elaichi chai', description: 'A soft, comforting chai with the unmistakable fragrance of cardamom. A lovely choice for afternoon breaks and familiar everyday cups.', tasting: 'Sweet aroma · Fragrant · Smooth', brew: 'Simmer with water and milk for 3–5 minutes, strain and enjoy. Add sweetness as you like.' },
    tulsi: { name: 'Tulsi Herbal', price: 399, note: 'Earthy · Fresh · Gentle', category: 'HERBAL BLEND', weight: '100g', image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1100&q=88', fallback: 'assets/tulsi-fallback.svg', alt: 'A soothing cup of tulsi herbal tea', description: 'A gentle herbal infusion with an earthy, fresh character. Made for a light, comforting pause whenever you need one.', tasting: 'Earthy · Fresh · Light', brew: 'Pour freshly boiled water over the blend and steep for 4–5 minutes. Strain and serve.' }
  };
  const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });
  const ORDER_EMAIL = 'hello@mittiandchai.in';
  const CART_STORAGE_KEY = 'mitti-chai-cart-v1';

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const bagToggle = document.querySelector('#bag-toggle');
  const cartDrawer = document.querySelector('#cart-drawer');
  const cartBackdrop = document.querySelector('#cart-backdrop');
  const cartClose = document.querySelector('#cart-close');
  const cartItems = document.querySelector('#cart-items');
  const bagCount = document.querySelector('#bag-count');
  const subtotalElement = document.querySelector('#cart-subtotal');
  const checkoutButton = document.querySelector('#checkout-button');
  const toast = document.querySelector('#toast');

  // Automatic hero photo slider with manual controls and reduced-motion support.
  const heroSlides = Array.from(document.querySelectorAll('[data-hero-slide]'));
  const heroDots = Array.from(document.querySelectorAll('[data-hero-goto]'));
  const heroPrev = document.querySelector('[data-hero-prev]');
  const heroNext = document.querySelector('[data-hero-next]');
  const heroToggle = document.querySelector('[data-hero-toggle]');
  const heroSlideStatus = document.querySelector('#hero-slide-status');
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const HERO_INTERVAL = 5500;
  let heroIndex = 0;
  let heroAutoplay = !reduceMotionQuery.matches;
  let heroTimer = null;

  function showHeroSlide(index) {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, slideIndex) => {
      const active = slideIndex === heroIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });

    heroDots.forEach((dot, dotIndex) => {
      const active = dotIndex === heroIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });

    if (heroSlideStatus) {
      heroSlideStatus.textContent = `Hero image ${heroIndex + 1} of ${heroSlides.length}`;
    }
  }

  function stopHeroTimer() {
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function startHeroTimer() {
    stopHeroTimer();
    if (!heroAutoplay || reduceMotionQuery.matches || heroSlides.length < 2 || document.hidden) return;
    heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), HERO_INTERVAL);
  }

  function updateHeroToggle() {
    if (!heroToggle) return;
    heroToggle.textContent = heroAutoplay ? 'Ⅱ' : '▶';
    heroToggle.setAttribute('aria-label', heroAutoplay ? 'Pause slideshow' : 'Play slideshow');
    heroToggle.setAttribute('aria-pressed', String(!heroAutoplay));
  }

  if (heroSlides.length) {
    showHeroSlide(0);
    updateHeroToggle();

    heroPrev?.addEventListener('click', () => {
      showHeroSlide(heroIndex - 1);
      startHeroTimer();
    });
    heroNext?.addEventListener('click', () => {
      showHeroSlide(heroIndex + 1);
      startHeroTimer();
    });
    heroDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = Number(dot.dataset.heroGoto);
        if (Number.isInteger(targetIndex)) showHeroSlide(targetIndex);
        startHeroTimer();
      });
    });
    heroToggle?.addEventListener('click', () => {
      heroAutoplay = !heroAutoplay;
      updateHeroToggle();
      startHeroTimer();
    });

    document.addEventListener('visibilitychange', startHeroTimer);
    reduceMotionQuery.addEventListener('change', (event) => {
      if (event.matches) heroAutoplay = false;
      updateHeroToggle();
      startHeroTimer();
    });
    startHeroTimer();
  }

  let cart = loadCart();
  let toastTimer;
  let lastFocusedElement = null;

  function loadCart() {
    try {
      const stored = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '{}');
      const clean = {};
      Object.entries(stored).forEach(([id, quantity]) => {
        if (products[id] && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
          clean[id] = quantity;
        }
      });
      return clean;
    } catch (error) {
      return {};
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      // The cart remains usable for the current page session if storage is unavailable.
    }
  }

  function getCartCount() {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  }

  function getSubtotal() {
    return Object.entries(cart).reduce((total, [id, quantity]) => {
      return total + products[id].price * quantity;
    }, 0);
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function renderCart() {
    const count = getCartCount();
    if (bagCount) bagCount.textContent = String(count);
    if (bagToggle) bagToggle.setAttribute('aria-label', `Open chai bag, ${count} item${count === 1 ? '' : 's'}`);
    if (subtotalElement) subtotalElement.textContent = currency.format(getSubtotal());
    if (checkoutButton) checkoutButton.disabled = count === 0;
    if (!cartItems) return;

    cartItems.replaceChildren();
    const entries = Object.entries(cart);
    if (entries.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'cart-empty';
      empty.textContent = 'Your bag is waiting for its first cup.';
      cartItems.append(empty);
      return;
    }

    entries.forEach(([id, quantity]) => {
      const product = products[id];
      const item = document.createElement('article');
      item.className = 'cart-item';

      const details = document.createElement('div');
      details.className = 'cart-item-details';
      const title = document.createElement('h3');
      title.textContent = product.name;
      const unitPrice = document.createElement('p');
      unitPrice.textContent = `${currency.format(product.price)} / 100g`;
      details.append(title, unitPrice);

      const controls = document.createElement('div');
      controls.className = 'quantity-controls';
      const decrease = document.createElement('button');
      decrease.type = 'button';
      decrease.className = 'quantity-button';
      decrease.dataset.action = 'decrease';
      decrease.dataset.productId = id;
      decrease.setAttribute('aria-label', `Decrease ${product.name} quantity`);
      decrease.textContent = '−';
      const quantityText = document.createElement('span');
      quantityText.textContent = String(quantity);
      quantityText.setAttribute('aria-label', `Quantity ${quantity}`);
      const increase = document.createElement('button');
      increase.type = 'button';
      increase.className = 'quantity-button';
      increase.dataset.action = 'increase';
      increase.dataset.productId = id;
      increase.setAttribute('aria-label', `Increase ${product.name} quantity`);
      increase.textContent = '+';
      controls.append(decrease, quantityText, increase);

      const lineTotal = document.createElement('strong');
      lineTotal.className = 'cart-line-total';
      lineTotal.textContent = currency.format(product.price * quantity);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-item';
      remove.dataset.action = 'remove';
      remove.dataset.productId = id;
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${product.name} from bag`);

      const right = document.createElement('div');
      right.className = 'cart-item-right';
      right.append(lineTotal, remove);
      item.append(details, controls, right);
      cartItems.append(item);
    });
  }

  function addProduct(id) {
    if (!products[id]) return;
    cart[id] = Math.min((cart[id] || 0) + 1, 99);
    saveCart();
    renderCart();
    showToast(`${products[id].name} added to your chai bag.`);
  }

  function updateQuantity(id, action) {
    if (!products[id] || !cart[id]) return;
    if (action === 'increase') cart[id] = Math.min(cart[id] + 1, 99);
    if (action === 'decrease') cart[id] -= 1;
    if (action === 'remove' || cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    lastFocusedElement = document.activeElement;
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('visible');
    bagToggle?.setAttribute('aria-expanded', 'true');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartDrawer.inert = false;
    cartBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open');
    cartClose?.focus();
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('visible');
    bagToggle?.setAttribute('aria-expanded', 'false');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartDrawer.inert = true;
    cartBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  bagToggle?.addEventListener('click', openCart);
  cartClose?.addEventListener('click', closeCart);
  cartBackdrop?.addEventListener('click', closeCart);
  cartItems?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    updateQuantity(button.dataset.productId, button.dataset.action);
  });

  document.querySelectorAll('.add-button').forEach((button) => {
    button.addEventListener('click', () => addProduct(button.dataset.productId));
  });

  checkoutButton?.addEventListener('click', () => {
    const entries = Object.entries(cart);
    if (!entries.length) return;
    const lines = entries.map(([id, quantity]) => {
      const product = products[id];
      return `${product.name} x ${quantity} — ${currency.format(product.price * quantity)}`;
    });
    const body = [
      'Hello Mitti & Chai,',
      '',
      'I would like to enquire about this order:',
      ...lines,
      '',
      `Subtotal: ${currency.format(getSubtotal())}`,
      '',
      'Please confirm availability, shipping and payment details.',
      '',
      'Thank you!'
    ].join('\n');
    const subject = encodeURIComponent('Mitti & Chai order enquiry');
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
  });

  // Mobile navigation.
  menuToggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('open') || false;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open navigation');
    });
  });

  // Keep the cart drawer keyboard-operable and return focus when closed.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (cartDrawer?.classList.contains('open')) closeCart();
      if (nav?.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Open navigation');
        menuToggle?.focus();
      }
    }
    if (event.key === 'Tab' && cartDrawer?.classList.contains('open')) {
      const focusable = cartDrawer.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Image fallback keeps layout intact when remote images cannot be reached.
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === 'true') return;
      img.dataset.fallbackApplied = 'true';
      img.src = img.dataset.fallback;
    });
  });

  const reviews = [
    {
      text: 'The masala chai tastes just like home. The aroma is beautiful, the spices are balanced and it has become my favourite part of the morning.',
      name: 'Aarushi Mehta',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
    },
    {
      text: 'A lovely cup for slow evenings. The Kahwa is delicate, fragrant and feels like a little treat after a long day.',
      name: 'Kabir Sethi',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'
    },
    {
      text: 'I got the sampler for my family and now everyone has a favourite. It has brought our evening chai ritual back.',
      name: 'Meera Nair',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
    }
  ];
  let reviewIndex = 0;

  function renderReview() {
    const review = reviews[reviewIndex];
    const copy = document.querySelector('#review-copy');
    const name = document.querySelector('#review-name');
    const avatar = document.querySelector('#review-avatar');
    const count = document.querySelector('#review-count');
    if (!copy || !name || !avatar || !count) return;
    copy.textContent = review.text;
    name.textContent = review.name;
    avatar.dataset.fallbackApplied = 'false';
    avatar.src = review.image;
    avatar.alt = `Illustrative portrait for ${review.name}`;
    count.textContent = `${String(reviewIndex + 1).padStart(2, '0')} / ${String(reviews.length).padStart(2, '0')}`;
  }

  document.querySelector('#review-prev')?.addEventListener('click', () => {
    reviewIndex = (reviewIndex + reviews.length - 1) % reviews.length;
    renderReview();
  });
  document.querySelector('#review-next')?.addEventListener('click', () => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    renderReview();
  });

  // The signup opens a pre-filled email draft; a mailing platform is needed for automatic capture.
  document.querySelector('#subscribe-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.querySelector('#email');
    const note = document.querySelector('#form-note');
    if (!(email instanceof HTMLInputElement) || !email.checkValidity()) {
      email?.reportValidity();
      return;
    }
    const subject = encodeURIComponent('Mitti & Chai newsletter signup');
    const body = encodeURIComponent(`Please add this email address to the Mitti & Chai newsletter: ${email.value.trim()}`);
    if (note) note.textContent = 'Your email app will open with a signup request. Press Send to complete it.';
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
  });

  // Shop collection filters.
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const shopCards = Array.from(document.querySelectorAll('.shop-product-card'));
  const shopCount = document.querySelector('#shop-count');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let visible = 0;
      shopCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (shopCount) shopCount.textContent = `${visible} ${visible === 1 ? 'blend' : 'blends'}`;
    });
  });

  // Populate a product detail page from its ?product= query parameter.
  const productDetail = document.querySelector('[data-product-detail]');
  if (productDetail) {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('product');
    const id = Object.prototype.hasOwnProperty.call(products, requestedId) ? requestedId : 'masala';
    const product = products[id];
    const setText = (selector, value) => {
      const element = productDetail.querySelector(selector);
      if (element) element.textContent = value;
    };
    setText('[data-product-category]', product.category);
    setText('[data-product-name]', product.name);
    setText('[data-product-note]', product.note);
    setText('[data-product-price-value]', `₹${product.price}`);
    setText('[data-product-price-weight]', `/ ${product.weight}`);
    setText('[data-product-description]', product.description);
    setText('[data-product-tasting]', product.tasting);
    setText('[data-product-weight]', product.weight);
    setText('[data-product-brew]', product.brew);
    const image = productDetail.querySelector('[data-product-image]');
    if (image) {
      image.src = product.image;
      image.dataset.fallback = product.fallback;
      image.dataset.fallbackApplied = 'false';
      image.alt = product.alt;
    }
    productDetail.querySelectorAll('.add-button').forEach((button) => {
      button.dataset.productId = id;
      button.setAttribute('aria-label', `Add ${product.name} to bag`);
    });
    document.title = `${product.name} | Mitti & Chai`;
  }

  // Contact form: clearly prepares an email draft; it does not claim server delivery.
  document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    const name = form.elements.namedItem('name').value.trim();
    const email = form.elements.namedItem('email').value.trim();
    const subjectChoice = form.elements.namedItem('subject').value;
    const message = form.elements.namedItem('message').value.trim();
    const subject = encodeURIComponent(`Mitti & Chai — ${subjectChoice}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const note = document.querySelector('#contact-note');
    if (note) note.textContent = 'Your email app will open with this message ready. Press Send to contact us.';
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
  });

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  renderCart();
})();
