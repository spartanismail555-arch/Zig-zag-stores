// ==========================================
// 1. LIGHT / DARK THEME TOGGLE (Via Lightning Bolt designed made by Spartan ⚡)
// ==========================================
const themeToggleBolt = document.getElementById('theme-toggle');
const root = document.documentElement;

// Restore saved theme from local storage if available
const savedTheme = localStorage.getItem('zigzag-theme');
if (savedTheme) {
  root.setAttribute('data-theme', savedTheme);
}

if (themeToggleBolt) {
  themeToggleBolt.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const currentTheme = root.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
      root.removeAttribute('data-theme');
      localStorage.setItem('zigzag-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('zigzag-theme', 'light');
    }
  });
}

// ==========================================
// 2. MOBILE NAVIGATION DRAWER
// ==========================================
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
  // Toggle navigation menu on mobile icon click
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Switch icon between hamburger bars and close icon (X)
    if (navLinks.classList.contains('active')) {
      menuBtn.classList.replace('fa-bars', 'fa-xmark');
    } else {
      menuBtn.classList.replace('fa-xmark', 'fa-bars');
    }
  });

  // Automatically close mobile menu drawer when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuBtn.classList.replace('fa-xmark', 'fa-bars');
    });
  });
}

// ==========================================
// 3. INTERACTIVE ADD TO CART BUTTON FEEDBACK
// ==========================================
const cartBtns = document.querySelectorAll('.cart-btn');

cartBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    const originalContent = this.innerHTML;
    
    // Switch to confirmation state
    this.innerHTML = '<i class="fas fa-check"></i> Added!';
    this.style.background = 'var(--gold)';
    this.style.color = '#000';

    // Revert back after 1.8 seconds
    setTimeout(() => {
      this.innerHTML = originalContent;
      this.style.background = 'transparent';
      this.style.color = 'var(--gold)';
    }, 1800);
  });
});

// ==========================================
// 4. NEWSLETTER FORM SUBMISSION
// ==========================================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const button = newsletterForm.querySelector('button');
    
    if (input && input.value.trim() !== '') {
      button.innerHTML = 'Subscribed! ⚡';
      button.style.background = '#28a745';
      button.style.color = '#fff';
      input.value = '';
      
      setTimeout(() => {
        button.innerHTML = 'Subscribe <i class="fas fa-paper-plane"></i>';
        button.style.background = 'var(--gold)';
        button.style.color = '#000';
      }, 3000);
    }
  });
}
