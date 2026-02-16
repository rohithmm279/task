// profile.js - Profile Page Edit Mode
// Task 7: Profile Page Edit Mode

let isEditMode = false;

/**
 * Initialize profile page
 */
const initializeProfile = () => {
  const editBtn = document.getElementById('editProfileBtn');
  const saveBtn = document.getElementById('saveProfileBtn');
  const cancelBtn = document.getElementById('cancelProfileBtn');

  if (editBtn) {
    editBtn.addEventListener('click', toggleEditMode);
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', saveProfile);
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', cancelEdit);
  }

  // Load profile data if available
  loadProfileData();
};

/**
 * Load profile data from sessionStorage or use defaults
 */
const loadProfileData = () => {
  const currentUser = sessionStorage.getItem('currentUser') || 'John Doe';
  const nameParts = currentUser.split(' ');
  const firstName = nameParts[0] || 'John';
  const lastName = nameParts.slice(1).join(' ') || 'Doe';

  // Update profile display
  document.getElementById('profileName').textContent = `${firstName} ${lastName}`;
  document.getElementById('firstName').value = firstName;
  document.getElementById('lastName').value = lastName;
  document.getElementById('firstNameDisplay').textContent = firstName;
  document.getElementById('lastNameDisplay').textContent = lastName;

  // Set avatar initial
  const avatarElement = document.getElementById('profileAvatar');
  if (avatarElement) {
    const initials = firstName.charAt(0) + lastName.charAt(0);
    avatarElement.textContent = initials;
  }
};

/**
 * Toggle edit mode
 * Task 7: Toggle edit/save mode
 */
const toggleEditMode = () => {
  isEditMode = true;

  const editBtn = document.getElementById('editProfileBtn');
  const saveBtn = document.getElementById('saveProfileBtn');
  const cancelBtn = document.getElementById('cancelProfileBtn');

  // Show save and cancel buttons
  editBtn.style.display = 'none';
  saveBtn.style.display = 'block';
  cancelBtn.style.display = 'block';

  // Enable all input fields and show them (Task 7: Enable input fields)
  toggleAllInputFields(true);
};

/**
 * Cancel edit mode
 */
const cancelEdit = () => {
  isEditMode = false;

  const editBtn = document.getElementById('editProfileBtn');
  const saveBtn = document.getElementById('saveProfileBtn');
  const cancelBtn = document.getElementById('cancelProfileBtn');

  // Show edit button, hide save and cancel
  editBtn.style.display = 'block';
  saveBtn.style.display = 'none';
  cancelBtn.style.display = 'none';

  // Disable all input fields and hide them
  toggleAllInputFields(false);

  // Reset values to original
  loadProfileData();
};

/**
 * Toggle all input field visibility and state
 * Task 7: Enable/disable form fields
 * @param {boolean} enable - Whether to enable edit mode
 */
const toggleAllInputFields = (enable) => {
  const inputFields = document.querySelectorAll('.profile-info input');
  const displayElements = document.querySelectorAll('[id$="Display"]');

  inputFields.forEach(input => {
    input.style.display = enable ? 'block' : 'none';
    input.disabled = !enable;
  });

  displayElements.forEach(element => {
    element.style.display = enable ? 'none' : 'block';
  });
};

/**
 * Save profile changes
 * Task 7: Save changes and switch back to view mode
 * Task 10: Alert & Notification System
 */
const saveProfile = () => {
  // Get all input values
  const profileData = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    program: document.getElementById('program').value.trim(),
    year: document.getElementById('year').value.trim(),
    gpa: document.getElementById('gpa').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    state: document.getElementById('state').value.trim(),
    zip: document.getElementById('zip').value.trim()
  };

  // Validate required fields
  if (!profileData.firstName || !profileData.lastName || !profileData.email) {
    showAlert('Please fill in all required fields (First Name, Last Name, Email)', 'warning', 'alertContainer');
    return;
  }

  // Update display elements with new values (Task 7: DOM manipulation)
  document.getElementById('firstNameDisplay').textContent = profileData.firstName;
  document.getElementById('lastNameDisplay').textContent = profileData.lastName;
  document.getElementById('emailDisplay').textContent = profileData.email;
  document.getElementById('phoneDisplay').textContent = profileData.phone;
  document.getElementById('programDisplay').textContent = profileData.program;
  document.getElementById('yearDisplay').textContent = profileData.year;
  document.getElementById('gpaDisplay').textContent = profileData.gpa;
  document.getElementById('addressDisplay').textContent = profileData.address;
  document.getElementById('cityDisplay').textContent = profileData.city;
  document.getElementById('stateDisplay').textContent = profileData.state;
  document.getElementById('zipDisplay').textContent = profileData.zip;

  // Update profile name
  const fullName = `${profileData.firstName} ${profileData.lastName}`;
  document.getElementById('profileName').textContent = fullName;

  // Update avatar initials
  const avatarElement = document.getElementById('profileAvatar');
  const initials = profileData.firstName.charAt(0) + profileData.lastName.charAt(0);
  avatarElement.textContent = initials;

  // Store profile data in sessionStorage
  sessionStorage.setItem('userProfile', JSON.stringify(profileData));

  // Exit edit mode
  const editBtn = document.getElementById('editProfileBtn');
  const saveBtn = document.getElementById('saveProfileBtn');
  const cancelBtn = document.getElementById('cancelProfileBtn');

  editBtn.style.display = 'block';
  saveBtn.style.display = 'none';
  cancelBtn.style.display = 'none';

  // Hide input fields
  toggleAllInputFields(false);

  // Show success alert (Task 10: Alert system)
  showAlert('Profile updated successfully!', 'success', 'alertContainer');

  isEditMode = false;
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeProfile();
});
