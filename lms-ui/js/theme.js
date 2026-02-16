// theme.js - Theme Switcher (Light / Dark Mode)
// Task 8: Theme Switcher (Light / Dark Mode)

/**
 * Initialize theme switcher
 * Loads stored theme from localStorage and applies it
 */
const initializeTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);
};

/**
 * Apply theme to the document
 * @param {string} theme - 'light' or 'dark'
 */
const applyTheme = (theme) => {
  const htmlElement = document.documentElement;
  const body = document.body;
  const themeToggleBtn = document.getElementById('themeToggle');

  if (theme === 'dark') {
    body.classList.add('dark-mode');
    if (themeToggleBtn) {
      themeToggleBtn.textContent = '☀️';
      themeToggleBtn.title = 'Switch to Light Mode';
    }
  } else {
    body.classList.remove('dark-mode');
    if (themeToggleBtn) {
      themeToggleBtn.textContent = '🌙';
      themeToggleBtn.title = 'Switch to Dark Mode';
    }
  }

  localStorage.setItem('theme', theme);
};

/**
 * Toggle between light and dark themes
 */
const toggleTheme = () => {
  const currentTheme = localStorage.getItem('theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme on page load
  initializeTheme();

  // Theme toggle button
  const themeToggleBtn = document.getElementById('themeToggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Sidebar toggle button (Task 2)
  const menuToggleBtn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  
  if (menuToggleBtn && sidebar) {
    menuToggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('show');
    });

    // Close sidebar when a link is clicked
    const sidebarLinks = sidebar.querySelectorAll('.sidebar-menu-link');
    sidebarLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Only close on mobile
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('show');
        }
      });
    });
  }

  // Update active navigation link (Task 9)
  updateActiveNavigation();
});

/**
 * Update active navigation based on current page
 * Task 9: Navigation Active State
 */
const updateActiveNavigation = () => {
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  const navLinks = document.querySelectorAll('.sidebar-menu-link');
  const headerNavLinks = document.querySelectorAll('.header-nav a:not([href="index.html"])');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'dashboard.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  headerNavLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'dashboard.html')) {
      link.style.borderBottom = '2px solid var(--white)';
    } else {
      link.style.borderBottom = 'none';
    }
  });
};

// Handle window resize for responsive sidebar
window.addEventListener('resize', () => {
  const sidebar = document.getElementById('sidebar');
  if (sidebar && window.innerWidth > 768) {
    sidebar.classList.remove('show');
  }
});
