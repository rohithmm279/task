// assignments.js - Assignment Status Management
// Task 5: Assignment Status Management
// Task 6: Assignment Submission Simulation

/**
 * Assignment data structure
 * Task 5: Arrays/Objects for assignment data
 */
const assignmentsData = [
  {
    id: 1,
    title: 'JavaScript Fundamentals Exercise',
    course: 'WEB-101',
    subject: 'Web Development',
    dueDate: new Date(2026, 1, 18),
    submittedDate: null,
    status: 'pending',
    description: 'Create a calculator using vanilla JavaScript'
  },
  {
    id: 2,
    title: 'Database Design Project',
    course: 'DB-201',
    subject: 'Database Systems',
    dueDate: new Date(2026, 1, 20),
    submittedDate: new Date(2026, 1, 19),
    status: 'submitted',
    description: 'Design a normalized database schema'
  },
  {
    id: 3,
    title: 'Software Architecture Essay',
    course: 'SE-301',
    subject: 'Software Engineering',
    dueDate: new Date(2026, 1, 15),
    submittedDate: new Date(2026, 1, 17),
    status: 'late',
    description: 'Write an essay on SOLID principles'
  },
  {
    id: 4,
    title: 'Mobile App Prototype',
    course: 'APP-201',
    subject: 'Mobile Development',
    dueDate: new Date(2026, 1, 25),
    submittedDate: null,
    status: 'pending',
    description: 'Create a prototype for a mobile app'
  },
  {
    id: 5,
    title: 'Advanced JS Async Programming',
    course: 'WEB-301',
    subject: 'Web Development',
    dueDate: new Date(2026, 1, 22),
    submittedDate: new Date(2026, 1, 22),
    status: 'submitted',
    description: 'Master promises, async/await, and callbacks'
  },
  {
    id: 6,
    title: 'Cloud Deployment Task',
    course: 'CLOUD-201',
    subject: 'Cloud Computing',
    dueDate: new Date(2026, 1, 28),
    submittedDate: null,
    status: 'pending',
    description: 'Deploy an application to cloud platform'
  }
];

let currentAssignmentFilter = 'all';

/**
 * Render assignments
 * Task 5: Assignment Status Management with loops
 */
const renderAssignments = (filter = 'all') => {
  const container = document.getElementById('assignmentsContainer');
  
  if (!container) return;

  container.innerHTML = '';
  currentAssignmentFilter = filter;

  // Filter assignments (Task 5: Conditional statements)
  const filteredAssignments = filter === 'all' 
    ? assignmentsData 
    : assignmentsData.filter(assignment => assignment.status === filter);

  // Loop through assignments
  filteredAssignments.forEach(assignment => {
    const assignmentElement = createAssignmentElement(assignment);
    container.appendChild(assignmentElement);
  });

  if (filteredAssignments.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: var(--text-light);">No assignments found.</p>';
  }
};

/**
 * Create assignment element
 * Task 5: Dynamic class assignment based on status
 * @param {Object} assignment - Assignment data
 * @returns {HTMLElement} Assignment element
 */
const createAssignmentElement = (assignment) => {
  const item = document.createElement('div');
  item.className = `assignment-item ${assignment.status}`;
  item.id = `assignment-${assignment.id}`;

  // Format dates
  const dueDateStr = formatDate(assignment.dueDate);
  
  // Get status styling (Task 5: Dynamic class assignment)
  const statusClass = getStatusClass(assignment.status);
  const statusText = getStatusText(assignment.status);

  // Build footer content based on status
  let footerContent = `<span>Due: ${dueDateStr}</span>`;
  
  if (assignment.submittedDate) {
    footerContent = `<span>Submitted: ${formatDate(assignment.submittedDate)}</span>`;
  }

  if (assignment.status === 'pending') {
    footerContent += `<button class="btn btn-small btn-primary submit-btn" data-assignment-id="${assignment.id}">Submit Assignment</button>`;
  }

  item.innerHTML = `
    <div class="assignment-header">
      <h3 class="assignment-title">${assignment.title}</h3>
      <span class="badge ${statusClass}">${statusText}</span>
    </div>
    <p class="assignment-subject">${assignment.subject} (${assignment.course})</p>
    <p style="color: var(--text-light); font-size: 0.95rem; margin-bottom: 1rem;">${assignment.description}</p>
    <p class="assignment-due-date">Due: ${dueDateStr}</p>
    <div class="assignment-footer">
      ${footerContent}
    </div>
  `;

  // Add event listener for submit button
  if (assignment.status === 'pending') {
    const submitBtn = item.querySelector('.submit-btn');
    submitBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      handleAssignmentSubmit(assignment.id, item);
    });
  }

  return item;
};

/**
 * Get status CSS class
 * Task 5: Conditional statements for status rendering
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
 * - Change status from Pending to Submitted
 * - Disable submit button
 * - Show confirmation message
 * @param {number} assignmentId - Assignment ID
 * @param {HTMLElement} element - Assignment element
 */
const handleAssignmentSubmit = (assignmentId, element) => {
  const submitBtn = element.querySelector('.submit-btn');
  
  if (!submitBtn) return;

  // Find assignment in data
  const assignment = assignmentsData.find(a => a.id === assignmentId);
  if (!assignment) return;

  // Task 6: Change status from Pending to Submitted
  assignment.status = 'submitted';
  assignment.submittedDate = new Date();

  // Task 6: Update element classes
  element.classList.remove('pending');
  element.classList.add('submitted');

  // Update status badge
  const badge = element.querySelector('.badge');
  badge.textContent = 'Submitted';
  badge.className = 'badge badge-submitted';

  // Update footer - remove due date and button, show submitted date
  const footer = element.querySelector('.assignment-footer');
  footer.innerHTML = `<span>Submitted: ${formatDate(assignment.submittedDate)}</span>`;

  // Task 6: Disable submit button
  submitBtn.disabled = true;
  submitBtn.style.display = 'none';

  // Task 10: Show confirmation message
  showAlert(`Assignment "${assignment.title}" submitted successfully!`, 'success', 'alertContainer');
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

  // Auto-hide after 5 seconds (Task 10: setTimeout)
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

/**
 * Initialize filter buttons
 */
const initializeFilters = () => {
  const filterButtons = document.querySelectorAll('[data-filter]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update active button
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-secondary');
      });
      button.classList.remove('btn-secondary');
      button.classList.add('btn-primary');

      // Render filtered assignments
      renderAssignments(filter);
    });
  });
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderAssignments('all');
  initializeFilters();
});
