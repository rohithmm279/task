// auth.js - Login Validation (Client-Side)
// Task 1: Login Validation (Client-Side)

/**
 * Initialize login form validation
 */
const initializeLoginForm = () => {
  const loginForm = document.getElementById('loginForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginSubmit);
  }
};

/**
 * Handle login form submission
 * @param {Event} event - Form submission event
 */
const handleLoginSubmit = (event) => {
  event.preventDefault(); // Task 1: Prevent default form submission

  // Get form inputs
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');

  // Clear previous errors
  usernameError.classList.remove('show');
  passwordError.classList.remove('show');

  // Validate username
  const username = usernameInput.value.trim();
  let isValid = true;

  if (!username) {
    usernameError.classList.add('show');
    isValid = false;
  }

  // Validate password
  const password = passwordInput.value.trim();
  if (!password) {
    passwordError.classList.add('show');
    isValid = false;
  }

  // If validation passes, redirect to dashboard
  if (isValid) {
    // Show success alert
    showAlert('Login successful! Redirecting to dashboard...', 'success', 'alertContainer');

    // Store username in sessionStorage for display
    sessionStorage.setItem('currentUser', username);

    // Redirect after 1.5 seconds (UI navigation only)
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  }
};

/**
 * Display alert message
 * Task 10: Alert & Notification System
 * @param {string} message - Alert message
 * @param {string} type - 'success', 'danger', 'info', 'warning'
 * @param {string} containerId - ID of container for alert
 */
const showAlert = (message, type = 'info', containerId = 'alertContainer') => {
  const container = document.getElementById(containerId);
  
  if (!container) return;

  // Create alert element
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  alert.style.animation = 'slideIn 0.3s ease';

  // Add close button
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.cssText = 'background: none; border: none; color: inherit; cursor: pointer; font-size: 1.5rem; float: right; padding: 0; margin-top: -5px;';
  closeBtn.addEventListener('click', () => {
    alert.classList.add('fade-out');
    setTimeout(() => alert.remove(), 300);
  });

  alert.appendChild(closeBtn);
  container.appendChild(alert);

  // Auto-hide alert after 5 seconds (Task 10)
  const timeout = setTimeout(() => {
    if (alert.parentNode) {
      alert.classList.add('fade-out');
      setTimeout(() => alert.remove(), 300);
    }
  }, 5000);

  // Clear timeout on manual close
  closeBtn.addEventListener('click', () => {
    clearTimeout(timeout);
  });

  return alert;
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeLoginForm();
});
