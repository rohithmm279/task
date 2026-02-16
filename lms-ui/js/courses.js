// courses.js - Course List Rendering
// Task 4: Course List Rendering

/**
 * Course data structure
 * Task 4: Arrays for storing course details
 */
const coursesData = [
  {
    id: 1,
    title: 'Web Development Fundamentals',
    code: 'WEB-101',
    instructor: 'Dr. Sarah Johnson',
    status: 'active',
    progress: 65,
    description: 'Learn the basics of HTML, CSS, and JavaScript'
  },
  {
    id: 2,
    title: 'Database Systems',
    code: 'DB-201',
    instructor: 'Prof. Michael Chen',
    status: 'active',
    progress: 80,
    description: 'Master SQL, normalization, and database design'
  },
  {
    id: 3,
    title: 'Software Engineering Principles',
    code: 'SE-301',
    instructor: 'Dr. Emily Williams',
    status: 'active',
    progress: 50,
    description: 'Understand design patterns, SOLID principles, and best practices'
  },
  {
    id: 4,
    title: 'Mobile App Development',
    code: 'APP-201',
    instructor: 'Prof. James Martinez',
    status: 'active',
    progress: 45,
    description: 'Build native apps for iOS and Android'
  },
  {
    id: 5,
    title: 'Advanced JavaScript',
    code: 'WEB-301',
    instructor: 'Dr. Sarah Johnson',
    status: 'completed',
    progress: 100,
    description: 'Master ES6+, async programming, and functional concepts'
  },
  {
    id: 6,
    title: 'Cloud Computing',
    code: 'CLOUD-201',
    instructor: 'Prof. David Kim',
    status: 'active',
    progress: 40,
    description: 'Deploy and manage applications on cloud platforms'
  },
  {
    id: 7,
    title: 'Artificial Intelligence',
    code: 'AI-401',
    instructor: 'Dr. Lisa Anderson',
    status: 'active',
    progress: 30,
    description: 'Introduction to machine learning and neural networks'
  },
  {
    id: 8,
    title: 'Data Structures',
    code: 'CS-202',
    instructor: 'Prof. Robert Taylor',
    status: 'completed',
    progress: 100,
    description: 'Understand arrays, linked lists, trees, and graphs'
  }
];

let currentFilter = 'all';

/**
 * Render course cards
 * Task 4: DOM creation (createElement) and dynamic rendering
 */
const renderCourses = (filter = 'all') => {
  const container = document.getElementById('coursesContainer');
  
  if (!container) return;

  // Clear existing content
  container.innerHTML = '';

  currentFilter = filter;

  // Filter courses based on status (Task 4: Conditional rendering)
  const filteredCourses = filter === 'all' 
    ? coursesData 
    : coursesData.filter(course => course.status === filter);

  // Loop through courses and create cards
  filteredCourses.forEach(course => {
    const courseCard = createCourseCard(course);
    container.appendChild(courseCard);
  });

  // Show message if no courses found
  if (filteredCourses.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No courses found.</p>';
  }
};

/**
 * Create course card element
 * Task 4: DOM creation with createElement
 * @param {Object} course - Course data
 * @returns {HTMLElement} Course card element
 */
const createCourseCard = (course) => {
  const card = document.createElement('div');
  card.className = 'course-card';
  card.id = `course-${course.id}`;

  // Create status badge (Task 4: Conditional rendering for status labels)
  const statusBadge = document.createElement('span');
  statusBadge.className = `badge badge-${course.status}`;
  statusBadge.textContent = course.status === 'active' ? 'Active' : 'Completed';

  card.innerHTML = `
    <div class="course-card-header">
      <h3 class="course-card-title">${course.title}</h3>
    </div>
    <div class="course-card-body">
      <p class="course-code">Course Code: ${course.code}</p>
      <p class="course-instructor">Instructor: ${course.instructor}</p>
      <p>${course.description}</p>
      <div class="course-status">
        <div class="course-progress">Progress: ${course.progress}%</div>
        <div>${statusBadge.outerHTML}</div>
      </div>
    </div>
  `;

  // Add click handler for navigation
  card.addEventListener('click', () => {
    // Store selected course for detail page
    sessionStorage.setItem('selectedCourse', JSON.stringify(course));
    // Navigate to course detail page (if implemented)
    // window.location.href = `course-detail.html?id=${course.id}`;
  });

  return card;
};

/**
 * Initialize filter buttons
 */
const initializeFilters = () => {
  const filterButtons = document.querySelectorAll('[data-filter]');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update active button state
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-secondary');
      });
      button.classList.remove('btn-secondary');
      button.classList.add('btn-primary');

      // Render filtered courses
      renderCourses(filter);
    });
  });
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderCourses('all');
  initializeFilters();
});
