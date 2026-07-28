function productCardHtml(product) {
  const wished = isInWishlist(product.id);
  const stockBtn = product.inStock || product.onOrder
    ? `<button type="button" class="product-card__cart" data-add-cart="${product.id}">Add To Cart</button>`
    : `<span class="product-card__oos">Out Of Stock</span>`;

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card__media">
        ${product.isNew ? '<span class="product-card__badge">New</span>' : ''}
        <button type="button" class="product-card__wish ${wished ? 'is-active' : ''}" data-wish="${product.id}" aria-label="Add to wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-8-4.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-8 11-8 11z"/></svg>
          <span>Add to wishlist</span>
        </button>
        <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="product-card__link">
          <img src="${product.image}" alt="${product.name}" class="product-card__img product-card__img--main" loading="lazy">
          <img src="${product.hoverImage || product.image}" alt="" class="product-card__img product-card__img--hover" loading="lazy" aria-hidden="true">
        </a>
        <div class="product-card__actions">${stockBtn}</div>
      </div>
      <h3 class="product-card__title"><a href="product.html?slug=${encodeURIComponent(product.slug)}">${product.name}</a></h3>
      <p class="product-card__price">${formatPrice(product.price)}</p>
    </article>
  `;
}

function renderProductGrid(container, products) {
  if (!container) return;
  container.innerHTML = products.length ? products.map(productCardHtml).join('') : '<p class="empty-msg">No products found.</p>';
}

function bindProductCardEvents(root = document) {
  root.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-add-cart');
      if (addToCart(id)) {
        showToast('Added to cart');
        if (typeof openCartDrawer === 'function') openCartDrawer();
      } else showToast('Unable to add — out of stock');
    });
  });

  root.querySelectorAll('[data-wish]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-wish');
      const active = toggleWishlist(id);
      btn.classList.toggle('is-active', active);
      showToast(active ? 'Added to wishlist' : 'Removed from wishlist');
    });
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll('[data-hero-slide]');
  if (slides.length < 2) return;
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('is-active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-active');
  }, 5500);
}

function renderFullCartPage() {
  const root = document.getElementById('cart-root');
  if (!root) return;
  const cart = getCart();

  if (!cart.length) {
    root.innerHTML = `<div class="cart-empty"><p>Your shopping cart is empty.</p><a href="shop.html" class="btn btn--dark">Continue shopping</a></div>`;
    syncHeaderCounts();
    return;
  }

  const rows = cart
    .map((line) => {
      const p = getProductById(line.productId);
      if (!p) return '';
      return `
        <tr data-line="${p.id}">
          <td><img class="cart-item__thumb" src="${p.image}" alt=""></td>
          <td>
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="cart-item__name">${p.name}</a>
            <div class="qty-control qty-control--sm">
              <button type="button" data-qty-minus="${p.id}">−</button>
              <input type="text" value="${line.qty}" readonly>
              <button type="button" data-qty-plus="${p.id}">+</button>
            </div>
          </td>
          <td>${formatPrice(lineTotal(line))}</td>
          <td><button type="button" class="cart-remove" data-remove="${p.id}">Remove</button></td>
        </tr>`;
    })
    .join('');

  const coupon = getAppliedCoupon();
  root.innerHTML = `
    <div class="cart-layout">
      <div>
        <table class="cart-table"><thead><tr><th></th><th>Product</th><th>Total</th><th></th></tr></thead><tbody>${rows}</tbody></table>
        <form class="coupon-form" data-coupon-form>
          <input type="text" name="code" placeholder="Coupon code (try RIHAA10)" value="${coupon || ''}">
          <button type="submit">Apply</button>
        </form>
      </div>
      <aside class="cart-summary">
        <h2>Order Summary</h2>
        <div class="cart-summary__row"><span>Subtotal</span><span>${formatPrice(getCartSubtotal())}</span></div>
        <div class="cart-summary__row"><span>Discount</span><span>− ${formatPrice(getDiscountAmount())}</span></div>
        <div class="cart-summary__row cart-summary__total"><span>Total</span><span>${formatPrice(getCartTotal())}</span></div>
        <a href="checkout.html" class="btn btn--dark btn--block">Proceed to Checkout</a>
        <a href="shop.html" class="btn btn--outline btn--block">Continue Shopping</a>
      </aside>
    </div>`;

  root.querySelector('[data-coupon-form]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = new FormData(e.target).get('code');
    const r = applyCoupon(code);
    showToast(r.message);
    renderFullCartPage();
  });

  root.querySelectorAll('[data-remove]').forEach((btn) => btn.addEventListener('click', () => { removeFromCart(btn.getAttribute('data-remove')); renderFullCartPage(); }));
  root.querySelectorAll('[data-qty-minus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-minus');
      const line = getCart().find((l) => l.productId === id);
      if (line) updateCartQty(id, line.qty - 1);
      renderFullCartPage();
    });
  });
  root.querySelectorAll('[data-qty-plus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qty-plus');
      const line = getCart().find((l) => l.productId === id);
      if (line) updateCartQty(id, line.qty + 1);
      renderFullCartPage();
    });
  });
  syncHeaderCounts();
}

function renderWishlistPage() {
  const grid = document.getElementById('grid-wishlist');
  if (!grid) return;
  const items = getWishlist().map(getProductById).filter(Boolean);
  renderProductGrid(grid, items);
  bindProductCardEvents(grid);
}

function renderComparePage() {
  const root = document.getElementById('compare-root');
  if (!root) return;
  const items = getCompareList().map(getProductById).filter(Boolean);
  if (!items.length) {
    root.innerHTML = '<p class="empty-msg">No products to compare. Use "Add To Compare" on product pages.</p>';
    return;
  }
  root.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <tr><th>Name</th>${items.map((p) => `<td><a href="product.html?slug=${p.slug}">${p.name}</a></td>`).join('')}</tr>
        <tr><th>Image</th>${items.map((p) => `<td><img src="${p.image}" alt="" class="compare-thumb"></td>`).join('')}</tr>
        <tr><th>Price</th>${items.map((p) => `<td>${formatPrice(p.price)}</td>`).join('')}</tr>
        <tr><th>Availability</th>${items.map((p) => `<td>${getAvailabilityLabel(p)}</td>`).join('')}</tr>
        <tr><th>SKU</th>${items.map((p) => `<td>${p.sku}</td>`).join('')}</tr>
      </table>
    </div>`;
}

function renderSearchPage() {
  const q = new URLSearchParams(location.search).get('q') || '';
  const title = document.getElementById('search-query');
  if (title) title.textContent = q ? `Results for “${q}”` : 'Search';
  initShopFilters(searchProducts(q));
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.autoLayout !== 'false') {
    initSiteLayout({ nav: document.body.dataset.nav || '' });
  }
});
