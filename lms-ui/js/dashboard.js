// dashboard.js - Dynamic Dashboard Cards and Recent Assignments
// Task 3: Dynamic Dashboard Cards
// Task 4: Course List Rendering (reused for dashboard)

/**
 * Dashboard statistics data structure
 * Task 3: Arrays/Objects for dynamic content
 */
const dashboardStats = [
  {
    id: 'courses',
    label: 'Total Courses',
    value: 8,
    icon: '📚',
    color: '#007bff'
  },
  {
    id: 'assignments',
    label: 'Assignments Due',
    value: 5,
    icon: '📝',
    color: '#ffc107'
  },
  {
    id: 'attendance',
    label: 'Attendance',
    value: '92%',
    icon: '✓',
    color: '#28a745'
  },
  {
    id: 'gpa',
    label: 'Current GPA',
    value: '3.85',
    icon: '⭐',
    color: '#17a2b8'
  }
];

/**
 * Recent assignments data
 * Task 5: Assignment Status Management
 */
const recentAssignments = [
  {
    id: 1,
    title: 'JavaScript Fundamentals',
    subject: 'Web Development',
    course: 'WEB-101',
    dueDate: new Date(2026, 1, 18),
    submittedDate: null,
    status: 'pending'
  },
  {
    id: 2,
    title: 'Database Design Project',
    subject: 'Database Systems',
    course: 'DB-201',
    dueDate: new Date(2026, 1, 20),
    submittedDate: new Date(2026, 1, 19),
    status: 'submitted'
  },
  {
    id: 3,
    title: 'Software Architecture Essay',
    subject: 'Software Engineering',
    course: 'SE-301',
    dueDate: new Date(2026, 1, 15),
    submittedDate: new Date(2026, 1, 17),
    status: 'late'
  }
];

/**
 * Render dashboard statistics cards
 * Task 3: Dynamic Dashboard Cards using arrays/loops
 */
const renderDashboardCards = () => {
  const container = document.getElementById('dashboardCards');
  
  if (!container) return;

  // Clear existing content
  container.innerHTML = '';

  // Loop through statistics and create cards (Task 3: loops)
  dashboardStats.forEach(stat => {
    const card = document.createElement('div');
    card.className = `stat-card ${stat.id}`;
    
    card.innerHTML = `
      <div class="stat-card-label">${stat.label}</div>
      <div class="stat-card-value">${stat.value}</div>
      <div class="stat-card-icon">${stat.icon}</div>
    `;

    container.appendChild(card);
  });
};

/**
 * Render recent assignments on dashboard
 * Task 5: Assignment Status Management with conditional rendering
 */
const renderRecentAssignments = () => {
  const container = document.getElementById('recentAssignments');
  
  if (!container) return;

  // Clear existing content
  container.innerHTML = '';

  // Loop through assignments and create cards
  recentAssignments.forEach(assignment => {
    const assignmentElement = createAssignmentElement(assignment);
    container.appendChild(assignmentElement);
  });
};

/**
 * Create assignment HTML element
 * Task 5: Conditional rendering for status
 * @param {Object} assignment - Assignment data
 * @returns {HTMLElement} Assignment element
 */
const createAssignmentElement = (assignment) => {
  const item = document.createElement('div');
  item.className = `assignment-item ${assignment.status}`;
  item.id = `assignment-${assignment.id}`;

  // Format date
  const dueDateStr = formatDate(assignment.dueDate);
  
  // Determine status class and text
  const statusClass = getStatusClass(assignment.status);
  const statusText = getStatusText(assignment.status);

  item.innerHTML = `
    <div class="assignment-header">
      <h3 class="assignment-title">${assignment.title}</h3>
      <span class="badge ${statusClass}">${statusText}</span>
    </div>
    <p class="assignment-subject">${assignment.subject} (${assignment.course})</p>
    <p class="assignment-due-date">Due: ${dueDateStr}</p>
    <div class="assignment-footer">
      <span>${assignment.submittedDate ? `Submitted: ${formatDate(assignment.submittedDate)}` : ''}</span>
      ${assignment.status === 'pending' ? `<button class="btn btn-small btn-primary submit-btn" data-assignment-id="${assignment.id}">Submit Assignment</button>` : ''}
    </div>
  `;

  // Add event listener for submit button
  if (assignment.status === 'pending') {
    const submitBtn = item.querySelector('.submit-btn');
    submitBtn.addEventListener('click', () => handleAssignmentSubmit(assignment.id, item));
  }

  return item;
};

/**
 * Get status CSS class
 * Task 5: Conditional statements
 * @param {string} status - Status string
 * @returns {string} Badge class
 */
const getStatusClass = (status) => {
  const statusMap = {
    'pending': 'badge-pending',
    'submitted': 'badge-submitted',
    'late': 'badge-late'
  };
  return statusMap[status] || 'badge-pending';
};

/**
 * Get status display text
 * @param {string} status - Status string
 * @returns {string} Display text
 */
const getStatusText = (status) => {
  const textMap = {
    'pending': 'Pending',
    'submitted': 'Submitted',
    'late': 'Late'
  };
  return textMap[status] || 'Pending';
};

/**
 * Handle assignment submission
 * Task 6: Assignment Submission Simulation
 * @param {number} assignmentId - Assignment ID
 * @param {HTMLElement} element - Assignment element
 */
const handleAssignmentSubmit = (assignmentId, element) => {
  const submitBtn = element.querySelector('.submit-btn');
  
  if (!submitBtn) return;

  // Change status in data structure
  const assignment = recentAssignments.find(a => a.id === assignmentId);
  if (assignment) {
    assignment.status = 'submitted';
    assignment.submittedDate = new Date();

    // Update element classes
    element.classList.remove('pending');
    element.classList.add('submitted');

    // Update status badge
    const badge = element.querySelector('.badge');
    badge.textContent = 'Submitted';
    badge.className = 'badge badge-submitted';

    // Update footer
    const footer = element.querySelector('.assignment-footer');
    footer.innerHTML = `<span>Submitted: ${formatDate(assignment.submittedDate)}</span>`;

    // Disable and remove submit button
    submitBtn.disabled = true;
    submitBtn.style.display = 'none';

    // Show confirmation message (Task 10: Alert System)
    showAlert(`Assignment "${assignment.title}" submitted successfully!`, 'success', 'alertContainer');
  }
};

/**
 * Format date to readable string
 * Task 5: Date comparison (basic)
 * @param {Date} date - Date to format
 * @returns {string} Formatted date
 */
const formatDate = (date) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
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

  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  alert.style.animation = 'slideIn 0.3s ease';

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.cssText = 'background: none; border: none; color: inherit; cursor: pointer; font-size: 1.5rem; float: right; padding: 0; margin-top: -5px;';
  closeBtn.addEventListener('click', () => {
    alert.classList.add('fade-out');
    setTimeout(() => alert.remove(), 300);
  });

  alert.appendChild(closeBtn);
  container.appendChild(alert);

  // Auto-hide after 5 seconds (Task 10)
  const timeout = setTimeout(() => {
    if (alert.parentNode) {
      alert.classList.add('fade-out');
      setTimeout(() => alert.remove(), 300);
    }
  }, 5000);

  closeBtn.addEventListener('click', () => {
    clearTimeout(timeout);
  });

  return alert;
};

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
  renderDashboardCards();
  renderRecentAssignments();
});
