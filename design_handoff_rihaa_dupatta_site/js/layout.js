const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'separates', label: 'Separates', href: 'separates.html' },
  { id: 'unstitched', label: 'Unstitched', href: 'unstitched.html' },
  { id: 'stitched', label: 'Stitched', href: 'stitched.html' },
  { id: 'designer', label: 'Designer', href: 'designer.html' },
];

function navClass(id, active) {
  return active === id ? 'is-active' : '';
}

function renderSiteHeader(activeNav = '') {
  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  return `
  <div class="welcome-bar">
    <div class="container welcome-bar__inner">
      <span>Welcome to Rihaa</span>
      <span class="welcome-bar__sub">Explore our latest Stitched and Unstitched collections</span>
    </div>
  </div>
  <header class="site-header">
    <div class="container header-util">
      <div class="header-util__left">
        <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-label="Menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <button type="button" class="link-btn link-btn--search" data-open-search>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          Search
        </button>
      </div>
      <a href="index.html" class="site-logo">Rihaa</a>
      <div class="header-util__right">
        ${
          user
            ? `<div class="account-drop">
            <button type="button" class="link-btn account-drop__toggle" aria-expanded="false">My Account</button>
            <ul class="account-drop__menu">
              <li><a href="account.html#profile">Profile</a></li>
              <li><a href="account.html#orders">Orders History</a></li>
              <li><a href="account.html#password">Change Password</a></li>
              <li><button type="button" data-logout>Logout</button></li>
            </ul>
          </div>`
            : `<a href="login.html" class="link-btn">Login / Sign up</a>`
        }
        <a href="wishlist.html" class="icon-link" title="Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-8-4.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-8 11-8 11z"/></svg>
          <span class="icon-link__count" data-wishlist-count hidden>0</span>
        </a>
        <button type="button" class="icon-link icon-link--btn" data-open-cart title="Cart">
          Cart
          <span class="icon-link__count" data-cart-count hidden>0</span>
        </button>
      </div>
    </div>
    <nav class="container main-nav" aria-label="Primary">
      ${NAV_ITEMS.map((n) => `<a href="${n.href}" class="main-nav__link ${navClass(n.id, activeNav)}">${n.label}</a>`).join('')}
    </nav>
    <nav class="mobile-nav container" data-nav-panel aria-label="Mobile">
      ${NAV_ITEMS.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
        <a href="exclusive.html">Exclusive Collection</a>
      <a href="shop.html">Shop All</a>
      <a href="wishlist.html">Wishlist</a>
      <a href="compare.html">Compare</a>
      <a href="search.html">Search</a>
      <a href="contact.html">Contact Us</a>
      <a href="brand-story.html">Brand Story</a>
    </nav>
  </header>`;
}

function renderSiteFooter() {
  return `
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div>
        <p class="site-footer__tagline">At Rihaa we pay tribute to reviving the art of our talented craftsmanship.</p>
        <div class="site-footer__brand">Rihaa Women Eastern Fashion</div>
        <p class="site-footer__phone"><a href="tel:+923456387479">0092 345 6387 479</a></p>
      </div>
      <div>
        <h4>Customer Care</h4>
        <ul>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="policies.html">Policies</a></li>
          <li><a href="terms.html">Terms</a></li>
          <li><a href="brand-story.html">Brand Story</a></li>
        </ul>
      </div>
      <div>
        <h4>Shop</h4>
        <ul>
          <li><a href="designer.html">Designer</a></li>
          <li><a href="separates.html">Separates</a></li>
          <li><a href="unstitched.html">Unstitched</a></li>
          <li><a href="stitched.html">Stitched</a></li>
          <li><a href="exclusive.html">Exclusive Collection</a></li>
        </ul>
      </div>
      <div>
        <h4>Subscribe &amp; Save</h4>
        <p class="site-footer__note">Sign up now and get 10% discount coupon.</p>
        <form class="newsletter" data-newsletter>
          <input type="email" required placeholder="Your email" aria-label="Email">
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
    <div class="container site-footer__bottom">
      <span>© 2026 Rihaa. All Rights Reserved</span>
      <span>Powered by Webx Ecommerce ®</span>
    </div>
  </footer>`;
}

function renderOverlays() {
  return `
  <aside class="cart-drawer" data-cart-drawer aria-hidden="true">
    <div class="cart-drawer__backdrop" data-close-cart></div>
    <div class="cart-drawer__panel">
      <div class="cart-drawer__head">
        <h2>Cart</h2>
        <button type="button" class="cart-drawer__close" data-close-cart aria-label="Close">×</button>
      </div>
      <div class="cart-drawer__body" data-cart-drawer-body></div>
      <div class="cart-drawer__foot" data-cart-drawer-foot hidden></div>
    </div>
  </aside>
  <div class="search-modal" data-search-modal aria-hidden="true">
    <div class="search-modal__backdrop" data-close-search></div>
    <div class="search-modal__panel">
      <form action="search.html" method="get" class="search-modal__form">
        <input type="search" name="q" placeholder="Search products..." aria-label="Search" data-search-input>
        <button type="submit">Search</button>
      </form>
      <button type="button" class="search-modal__close" data-close-search>Close</button>
    </div>
  </div>`;
}

function renderCartDrawer() {
  const body = document.querySelector('[data-cart-drawer-body]');
  const foot = document.querySelector('[data-cart-drawer-foot]');
  if (!body) return;
  const cart = getCart();
  if (!cart.length) {
    body.innerHTML = '<p class="cart-drawer__empty">Your shopping cart is empty.</p>';
    if (foot) foot.hidden = true;
    return;
  }
  body.innerHTML = cart
    .map((line) => {
      const p = getProductById(line.productId);
      if (!p) return '';
      return `
      <div class="cart-drawer__line">
        <img src="${p.image}" alt="">
        <div>
          <a href="product.html?slug=${encodeURIComponent(p.slug)}">${p.name}</a>
          <span>${formatPrice(lineTotal(line))} × ${line.qty}</span>
        </div>
        <button type="button" data-drawer-remove="${p.id}" aria-label="Remove">×</button>
      </div>`;
    })
    .join('');
  if (foot) {
    foot.hidden = false;
    foot.innerHTML = `
      <div class="cart-drawer__subtotal"><span>Subtotal</span><strong>${formatPrice(getCartSubtotal())}</strong></div>
      <a href="cart.html" class="btn btn--outline btn--block">View Cart</a>
      <a href="checkout.html" class="btn btn--dark btn--block">Checkout</a>`;
  }
  body.querySelectorAll('[data-drawer-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.getAttribute('data-drawer-remove'));
      renderCartDrawer();
    });
  });
}

function openCartDrawer() {
  const drawer = document.querySelector('[data-cart-drawer]');
  if (!drawer) return;
  renderCartDrawer();
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeCartDrawer() {
  const drawer = document.querySelector('[data-cart-drawer]');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function initSiteLayout(options = {}) {
  const top = document.getElementById('site-chrome-top');
  const bottom = document.getElementById('site-chrome-bottom');
  if (top) top.innerHTML = renderSiteHeader(options.nav || '');
  if (bottom) bottom.innerHTML = renderSiteFooter() + renderOverlays();
  initChromeEvents();
  syncHeaderCounts();
  renderCartDrawer();
}

function initChromeEvents() {
  document.querySelector('[data-nav-toggle]')?.addEventListener('click', () => {
    const panel = document.querySelector('[data-nav-panel]');
    const btn = document.querySelector('[data-nav-toggle]');
    const open = panel?.classList.toggle('is-open');
    btn?.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.querySelectorAll('[data-open-cart]').forEach((el) => el.addEventListener('click', openCartDrawer));
  document.querySelectorAll('[data-close-cart]').forEach((el) => el.addEventListener('click', closeCartDrawer));

  document.querySelector('[data-open-search]')?.addEventListener('click', () => {
    document.querySelector('[data-search-modal]')?.classList.add('is-open');
    document.querySelector('[data-search-input]')?.focus();
  });
  document.querySelectorAll('[data-close-search]').forEach((el) =>
    el.addEventListener('click', () => document.querySelector('[data-search-modal]')?.classList.remove('is-open'))
  );

  document.querySelector('[data-logout]')?.addEventListener('click', () => {
    logoutUser();
    showToast('Logged out');
    location.reload();
  });

  const drop = document.querySelector('.account-drop');
  drop?.querySelector('.account-drop__toggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    drop.classList.toggle('is-open');
  });
  document.addEventListener('click', () => drop?.classList.remove('is-open'));

  document.querySelector('[data-newsletter]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you! Use coupon RIHAA10 for 10% off.');
    e.target.reset();
  });
}

function initCollectionPage(collectionId) {
  const col = COLLECTIONS.find((c) => c.id === collectionId);
  const title = document.getElementById('collection-title');
  const sub = document.getElementById('collection-sub');
  if (title && col) title.textContent = col.title;
  if (sub && col) sub.textContent = col.blurb;
  initShopFilters(getProductsByCollection(collectionId));
}

function initShopFilters(initialProducts) {
  const grid = document.getElementById('grid-shop');
  const sortEl = document.getElementById('filter-sort');
  const stockEl = document.getElementById('filter-stock');
  let products = [...initialProducts];

  function apply() {
    let list = [...products];
    if (stockEl?.value === 'instock') list = list.filter((p) => p.inStock);
    if (stockEl?.value === 'out') list = list.filter((p) => !p.inStock);
    const sort = sortEl?.value || 'featured';
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    renderProductGrid(grid, list);
    bindProductCardEvents(grid);
    const count = document.getElementById('result-count');
    if (count) count.textContent = list.length + ' products';
  }

  sortEl?.addEventListener('change', apply);
  stockEl?.addEventListener('change', apply);
  apply();
}

function initProductPage() {
  const params = new URLSearchParams(location.search);
  const product = getProductBySlug(params.get('slug') || '');
  const root = document.getElementById('product-root');
  if (!root || !product) {
    if (root) root.innerHTML = '<div class="container"><p>Product not found. <a href="shop.html">Browse shop</a></p></div>';
    return;
  }

  document.title = product.name + ' — Rihaa';
  let selectedVariant = product.variants[0]?.id || null;
  let selectedAddons = new Set();

  function currentUnitPrice() {
    if (selectedVariant) {
      const v = product.variants.find((x) => x.id === selectedVariant);
      if (v) return v.price;
    }
    return product.price;
  }

  function addonTotal() {
    let t = 0;
    selectedAddons.forEach((id) => {
      const a = product.addons.find((x) => x.id === id);
      if (a) t += a.price;
    });
    return t;
  }

  function renderPrice() {
    const el = document.getElementById('live-price');
    if (el) el.textContent = formatPrice(currentUnitPrice() + addonTotal());
  }

  const thumbs = [product.image, product.hoverImage].filter(Boolean);
  root.innerHTML = `
    <div class="container product-page">
      <p class="breadcrumb"><a href="index.html">Home</a> / <a href="${product.collection}.html">${product.category}</a> / ${product.name}</p>
      <div class="product-layout">
        <div class="product-gallery">
          <img class="product-gallery__main" id="main-img" src="${product.image}" alt="${product.name}">
          <div class="product-gallery__thumbs">${thumbs.map((src, i) => `<img src="${src}" class="${i === 0 ? 'is-active' : ''}" data-thumb="${src}" alt="">`).join('')}</div>
        </div>
        <div class="product-info">
          <h1 class="product-info__title">${product.name}</h1>
          <p class="product-info__review">${product.reviewCount ? product.reviewCount + ' reviews' : 'Be the first to review'}</p>
          <p class="product-info__price" id="live-price">${formatPrice(product.price)}</p>
          <ul class="product-meta-list">
            <li>${product.category}</li>
            <li>${product.pieces}</li>
            <li>${product.composition}</li>
          </ul>
          <p class="product-info__status ${product.inStock ? 'in-stock' : 'out-stock'}">${getAvailabilityLabel(product).toUpperCase()}</p>
          ${
            product.variants.length
              ? `<div class="option-block"><label>Stitching</label><select id="variant-select">${product.variants.map((v) => `<option value="${v.id}">${v.label} — ${formatPrice(v.price)}</option>`).join('')}</select></div>`
              : ''
          }
          ${
            product.addons.length
              ? `<div class="option-block"><label>Additional Items</label><div class="addon-list">${product.addons
                  .map((a) => `<label class="addon-check"><input type="checkbox" value="${a.id}"> ${a.label} (${formatPrice(a.price)})</label>`)
                  .join('')}</div></div>`
              : ''
          }
          <div class="qty-row">
            <label for="qty">Qty</label>
            <div class="qty-control">
              <button type="button" id="qty-minus">−</button>
              <input type="number" id="qty" value="1" min="1" max="10">
              <button type="button" id="qty-plus">+</button>
            </div>
          </div>
          <div class="product-info__actions">
            <button type="button" class="btn btn--dark btn--block" id="add-cart" ${product.inStock || product.onOrder ? '' : 'disabled'}>${product.inStock || product.onOrder ? 'Add to cart' : 'Out of stock'}</button>
            <button type="button" class="btn btn--outline btn--block" id="add-wish">Add to Wishlist</button>
            <button type="button" class="btn btn--ghost btn--block" id="add-compare">Add To Compare</button>
          </div>
          <div class="product-trust">
            <p><strong>Estimated delivery:</strong> 2–5 days across the country.</p>
            <p><strong>Free shipping:</strong> On first 3 orders over Rs. 5,000</p>
            <p><strong>Returns &amp; Exchange:</strong> 7-day return policy</p>
          </div>
          <dl class="product-sku">
            <div><dt>SKU</dt><dd>${product.sku}</dd></div>
            <div><dt>Brand</dt><dd>${product.brand}</dd></div>
            <div><dt>Categories</dt><dd>${product.category}</dd></div>
          </dl>
          <div class="product-share">
            <button type="button" data-share>Share</button>
            <a href="contact.html?subject=Question about ${encodeURIComponent(product.name)}">Ask a Question</a>
          </div>
        </div>
      </div>
      <div class="product-tabs">
        <div class="product-tabs__nav">
          <button type="button" class="is-active" data-tab="overview">Overview</button>
          <button type="button" data-tab="specs">Specifications</button>
          <button type="button" data-tab="shipping">Shipping and Returns</button>
          <button type="button" data-tab="reviews">Reviews</button>
        </div>
        <div class="product-tabs__panel is-active" data-panel="overview"><p>${product.overview}</p>${product.onOrder ? '<p><strong>On order:</strong> 50% advance required. Delivery 4–6 weeks.</p>' : ''}</div>
        <div class="product-tabs__panel" data-panel="specs"><table class="spec-table">${product.specifications.map((s) => `<tr><th>${s.label}</th><td>${s.value}</td></tr>`).join('')}</table></div>
        <div class="product-tabs__panel" data-panel="shipping"><p>Orders processed in 1–2 business days. Standard delivery 2–5 days. Free shipping on orders over Rs. 5,000. 7-day returns on unworn items with tags. <a href="policies.html">Full policy</a></p></div>
        <div class="product-tabs__panel" data-panel="reviews"><p>No reviews yet. Be the first to review this product after purchase.</p></div>
      </div>
    </div>`;

  root.querySelectorAll('[data-thumb]').forEach((img) => {
    img.addEventListener('click', () => {
      document.getElementById('main-img').src = img.getAttribute('data-thumb');
      root.querySelectorAll('[data-thumb]').forEach((t) => t.classList.remove('is-active'));
      img.classList.add('is-active');
    });
  });

  const qtyInput = document.getElementById('qty');
  document.getElementById('qty-minus').addEventListener('click', () => (qtyInput.value = String(Math.max(1, +qtyInput.value - 1))));
  document.getElementById('qty-plus').addEventListener('click', () => (qtyInput.value = String(Math.min(10, +qtyInput.value + 1))));

  document.getElementById('variant-select')?.addEventListener('change', (e) => {
    selectedVariant = e.target.value;
    renderPrice();
  });

  root.querySelectorAll('.addon-check input').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) selectedAddons.add(cb.value);
      else selectedAddons.delete(cb.value);
      renderPrice();
    });
  });

  document.getElementById('add-cart').addEventListener('click', () => {
    const q = parseInt(qtyInput.value, 10) || 1;
    if (addToCart(product.id, q, { variantId: selectedVariant, addonIds: [...selectedAddons] })) {
      showToast('Added to cart');
      openCartDrawer();
    }
  });

  const wishBtn = document.getElementById('add-wish');
  function syncWish() {
    wishBtn.textContent = isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist';
  }
  syncWish();
  wishBtn.addEventListener('click', () => {
    toggleWishlist(product.id);
    syncWish();
  });

  document.getElementById('add-compare').addEventListener('click', () => {
    const r = toggleCompare(product.id);
    showToast(r.ok ? (r.active ? 'Added to compare' : 'Removed from compare') : r.message);
  });

  root.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-tab]').forEach((b) => b.classList.remove('is-active'));
      root.querySelectorAll('[data-panel]').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      root.querySelector(`[data-panel="${btn.getAttribute('data-tab')}"]`)?.classList.add('is-active');
    });
  });

  document.querySelector('[data-share]')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(location.href);
    showToast('Link copied');
  });

  const related = PRODUCTS.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 4);
  renderProductGrid(document.getElementById('grid-related'), related);
  bindProductCardEvents(document.getElementById('grid-related'));
}
