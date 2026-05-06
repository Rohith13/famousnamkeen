/* ============================================================
   FAMOUS NAMKEEN — Main JavaScript
   Authentic Ratlami Sev · Premium D2C eCommerce
   ============================================================ */


/* ============================================================
   1. ANNOUNCEMENT BAR — Auto-rotate messages
   ============================================================ */

const announcements = [
  'Free Shipping pan-India on Orders Over <strong>₹599</strong> &nbsp;·&nbsp; Now Shipping from Ratlam, MP',
  'GI-Tagged Authenticity &nbsp;·&nbsp; <strong>Govt. of India Certified</strong> Origin Product',
  'Festive Gifting Now Open &nbsp;·&nbsp; <strong>Bulk Orders</strong> Welcome — Custom Branding Available'
];

let announcementIndex = 0;
const announcementText = document.querySelector('.announce-text');

function rotateAnnouncement() {
  if (!announcementText) return;

  // Fade out
  announcementText.style.transition = 'opacity 0.4s ease';
  announcementText.style.opacity = '0';

  setTimeout(() => {
    announcementIndex = (announcementIndex + 1) % announcements.length;
    announcementText.innerHTML = announcements[announcementIndex];
    announcementText.style.opacity = '1';
  }, 400);
}

// Rotate every 6 seconds
setInterval(rotateAnnouncement, 6000);


/* ============================================================
   2. NEWSLETTER FORM — Capture email subscriptions
   ============================================================ */

const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }

    // TODO: integrate with backend / Shopify / Mailchimp
    console.log('Newsletter signup:', email);

    // Reset form and show success
    emailInput.value = '';
    showNotification('Thank you — your ₹100 off code is on its way to your inbox.', 'success');
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}


/* ============================================================
   3. NOTIFICATION TOAST — Brand-aligned alerts
   ============================================================ */

function showNotification(message, type = 'success') {
  // Remove any existing notification
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast-notification toast-${type}`;
  toast.textContent = message;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '32px',
    right: '32px',
    padding: '18px 28px',
    background: type === 'success' ? '#0E1A3A' : '#6A1818',
    color: '#F5EFE3',
    fontFamily: "'Cinzel', serif",
    fontSize: '12px',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    borderRadius: '4px',
    boxShadow: '0 20px 40px -10px rgba(14, 26, 58, 0.4)',
    zIndex: '9999',
    opacity: '0',
    transform: 'translateY(20px)',
    transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
    maxWidth: '380px'
  });

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  // Auto-dismiss after 4 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}


/* ============================================================
   4. SMOOTH SCROLL — Anchor link navigation
   ============================================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


/* ============================================================
   5. CART STATE — Simple in-memory cart
   (Will be replaced by Shopify Storefront API in production)
   ============================================================ */

const cart = {
  items: [
    { sku: 'FN-RTL-250', name: 'Ratlami Sev', price: 180, quantity: 1 },
    { sku: 'FN-GRL-250', name: 'Garlic Sev', price: 180, quantity: 1 }
  ],

  count() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  total() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  add(sku, name, price) {
    const existing = this.items.find(item => item.sku === sku);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ sku, name, price, quantity: 1 });
    }
    updateCartUI();
  },

  remove(sku) {
    this.items = this.items.filter(item => item.sku !== sku);
    updateCartUI();
  }
};

function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    cartCount.textContent = cart.count();
    cartCount.style.display = cart.count() > 0 ? 'grid' : 'none';
  }
}


/* ============================================================
   6. PRODUCT CARDS — Click handler for adding to cart
   ============================================================ */

document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();

    const sku = card.dataset.sku;
    const name = card.querySelector('.product-meta .name').textContent;
    const priceText = card.querySelector('.product-meta .price').textContent;
    const price = parseInt(priceText.replace(/[^\d]/g, ''));

    cart.add(sku, name, price);
    showNotification(`${name} added to cart`, 'success');
  });
});


/* ============================================================
   7. CART BUTTON — Open cart drawer (placeholder)
   ============================================================ */

const cartBtn = document.getElementById('cart-btn');

if (cartBtn) {
  cartBtn.addEventListener('click', () => {
    if (cart.count() === 0) {
      showNotification('Your cart is as empty as a fresh-fried kadhai.', 'error');
      return;
    }

    const summary = cart.items.map(item =>
      `${item.name} × ${item.quantity}`
    ).join(' · ');

    showNotification(`Cart: ${summary} · Total ₹${cart.total()}`, 'success');
    // TODO: open cart drawer / navigate to /cart page
  });
}


/* ============================================================
   8. INITIALIZE on page load
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  console.log('🌶️  Famous Namkeen — Authentically Ratlam.');
});
