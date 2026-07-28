const CART_KEY = 'rihaa_cart';
const WISHLIST_KEY = 'rihaa_wishlist';
const COMPARE_KEY = 'rihaa_compare';
const USER_KEY = 'rihaa_user';
const ORDERS_KEY = 'rihaa_orders';
const COUPON_KEY = 'rihaa_coupon';

const VALID_COUPONS = { RIHAA10: 0.1, WELCOME10: 0.1 };

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
  return readJson(CART_KEY, []);
}

function lineTotal(line) {
  const product = getProductById(line.productId);
  if (!product) return 0;
  let unit = product.price;
  if (line.variantId && product.variants?.length) {
    const v = product.variants.find((x) => x.id === line.variantId);
    if (v) unit = v.price;
  }
  let addons = 0;
  (line.addonIds || []).forEach((aid) => {
    const a = product.addons?.find((x) => x.id === aid);
    if (a) addons += a.price;
  });
  return (unit + addons) * line.qty;
}

function saveCart(items) {
  writeJson(CART_KEY, items);
  syncHeaderCounts();
  if (typeof renderCartDrawer === 'function') renderCartDrawer();
}

function getCartCount() {
  return getCart().reduce((sum, line) => sum + line.qty, 0);
}

function getCartSubtotal() {
  return getCart().reduce((sum, line) => sum + lineTotal(line), 0);
}

function getAppliedCoupon() {
  return readJson(COUPON_KEY, null);
}

function applyCoupon(code) {
  const upper = (code || '').trim().toUpperCase();
  if (!VALID_COUPONS[upper]) return { ok: false, message: 'Invalid coupon code' };
  writeJson(COUPON_KEY, upper);
  return { ok: true, message: 'Coupon applied', discount: VALID_COUPONS[upper] };
}

function clearCoupon() {
  localStorage.removeItem(COUPON_KEY);
}

function getDiscountAmount() {
  const code = getAppliedCoupon();
  if (!code || !VALID_COUPONS[code]) return 0;
  return getCartSubtotal() * VALID_COUPONS[code];
}

function getCartTotal() {
  return Math.max(0, getCartSubtotal() - getDiscountAmount());
}

function addToCart(productId, qty = 1, options = {}) {
  const product = getProductById(productId);
  if (!product || (!product.inStock && !product.onOrder)) return false;
  const cart = getCart();
  const key = JSON.stringify({ productId, variantId: options.variantId || null, addonIds: options.addonIds || [] });
  const existing = cart.find(
    (l) =>
      l.productId === productId &&
      (l.variantId || null) === (options.variantId || null) &&
      JSON.stringify(l.addonIds || []) === JSON.stringify(options.addonIds || [])
  );
  if (existing) existing.qty += qty;
  else cart.push({ productId, qty, variantId: options.variantId || null, addonIds: options.addonIds || [] });
  saveCart(cart);
  return true;
}

function updateCartQty(productId, qty, match = {}) {
  let cart = getCart();
  cart = cart
    .map((l) => {
      if (l.productId !== productId) return l;
      if (match.variantId !== undefined && (l.variantId || null) !== match.variantId) return l;
      if (match.addonIds && JSON.stringify(l.addonIds) !== JSON.stringify(match.addonIds)) return l;
      return { ...l, qty };
    })
    .filter((l) => l.qty > 0);
  saveCart(cart);
}

function removeFromCart(productId, match = {}) {
  let cart = getCart().filter((l) => {
    if (l.productId !== productId) return true;
    if (match.variantId !== undefined && (l.variantId || null) !== match.variantId) return true;
    if (match.addonIds && JSON.stringify(l.addonIds) !== JSON.stringify(match.addonIds)) return true;
    return false;
  });
  saveCart(cart);
}

function getWishlist() {
  return readJson(WISHLIST_KEY, []);
}

function saveWishlist(ids) {
  writeJson(WISHLIST_KEY, ids);
  syncHeaderCounts();
}

function getWishlistCount() {
  return getWishlist().length;
}

function toggleWishlist(productId) {
  const list = getWishlist();
  const idx = list.indexOf(productId);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(productId);
  saveWishlist(list);
  return list.includes(productId);
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function getCompareList() {
  return readJson(COMPARE_KEY, []);
}

function toggleCompare(productId) {
  let list = getCompareList();
  if (list.includes(productId)) list = list.filter((id) => id !== productId);
  else {
    if (list.length >= 4) return { ok: false, message: 'You can compare up to 4 products' };
    list.push(productId);
  }
  writeJson(COMPARE_KEY, list);
  syncHeaderCounts();
  return { ok: true, active: list.includes(productId) };
}

function isInCompare(productId) {
  return getCompareList().includes(productId);
}

function getCurrentUser() {
  return readJson(USER_KEY, null);
}

function registerUser({ name, email, password, phone }) {
  if (!name || !email || !password) return { ok: false, message: 'Fill all required fields' };
  const users = readJson('rihaa_users', []);
  if (users.some((u) => u.email === email.toLowerCase())) return { ok: false, message: 'Email already registered' };
  const user = { id: 'u' + Date.now(), name, email: email.toLowerCase(), phone: phone || '', password };
  users.push(user);
  writeJson('rihaa_users', users);
  writeJson(USER_KEY, { id: user.id, name: user.name, email: user.email, phone: user.phone });
  return { ok: true };
}

function loginUser(email, password) {
  const users = readJson('rihaa_users', []);
  const user = users.find((u) => u.email === email.toLowerCase() && u.password === password);
  if (!user) return { ok: false, message: 'Invalid email or password' };
  writeJson(USER_KEY, { id: user.id, name: user.name, email: user.email, phone: user.phone });
  return { ok: true };
}

function logoutUser() {
  localStorage.removeItem(USER_KEY);
}

function updateProfile(data) {
  const user = getCurrentUser();
  if (!user) return { ok: false };
  const next = { ...user, ...data };
  writeJson(USER_KEY, next);
  const users = readJson('rihaa_users', []);
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx >= 0) users[idx] = { ...users[idx], ...data };
  writeJson('rihaa_users', users);
  return { ok: true };
}

function changePassword(current, nextPass) {
  const user = getCurrentUser();
  if (!user) return { ok: false, message: 'Not logged in' };
  const users = readJson('rihaa_users', []);
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx < 0 || users[idx].password !== current) return { ok: false, message: 'Current password incorrect' };
  users[idx].password = nextPass;
  writeJson('rihaa_users', users);
  return { ok: true, message: 'Password updated' };
}

function getOrders() {
  const user = getCurrentUser();
  if (!user) return [];
  return readJson(ORDERS_KEY, []).filter((o) => o.userId === user.id);
}

function placeOrder(shipping, paymentMethod) {
  const cart = getCart();
  if (!cart.length) return { ok: false, message: 'Cart is empty' };
  const user = getCurrentUser();
  const order = {
    id: 'ORD-' + Date.now(),
    userId: user?.id || 'guest',
    items: cart,
    subtotal: getCartSubtotal(),
    discount: getDiscountAmount(),
    total: getCartTotal(),
    shipping,
    paymentMethod,
    status: 'Processing',
    createdAt: new Date().toISOString(),
  };
  const orders = readJson(ORDERS_KEY, []);
  orders.unshift(order);
  writeJson(ORDERS_KEY, orders);
  saveCart([]);
  clearCoupon();
  return { ok: true, orderId: order.id };
}

function syncHeaderCounts() {
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(getCartCount());
    el.hidden = getCartCount() === 0;
  });
  document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
    el.textContent = String(getWishlistCount());
    el.hidden = getWishlistCount() === 0;
  });
  document.querySelectorAll('[data-compare-count]').forEach((el) => {
    el.textContent = String(getCompareList().length);
    el.hidden = getCompareList().length === 0;
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('toast--visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('toast--visible'), 2600);
}
