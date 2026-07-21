// 1. Target the empty grid in our HTML
const extensionsGrid = document.getElementById('extensions-grid');

// 2. Fetch the data.json file
async function loadExtensions() {
  try {
    const response = await fetch('./data.json');
    const extensions = await response.json();

    // 3. Render cards dynamically
    renderCards(extensions);
  } catch (error) {
    console.error('Error loading extensions data:', error);
  }
}

// Function to generate card HTML for each item
function renderCards(items) {
  // Clear any existing content
  extensionsGrid.innerHTML = '';

  // Loop through each extension object in the array
  items.forEach(item => {
    const cardHTML = `
      <article class="card">
        <div class="card-top">
          <img src="${item.logo}" alt="${item.name} logo" />
          <div class="card-content">
            <h2>${item.name}</h2>
            <p>${item.description}</p>
          </div>
        </div>
        <div class="card-bottom">
          <button class="button1" type="button">Remove</button>
        </div>
      </article>
    `;

    // Add card to the grid
    extensionsGrid.innerHTML += cardHTML;
  });
}

function renderCards(items) {
  extensionsGrid.innerHTML = '';

  items.forEach((item, index) => {
    const cardHTML = `
      <article class="card">
        <div class="card-top">
          <img src="${item.logo}" alt="${item.name} logo" />
          <div class="card-content">
            <h2>${item.name}</h2>
            <p>${item.description}</p>
          </div>
        </div>
        <div class="card-bottom">
          <!-- Added dataset index so JS knows WHICH item to remove -->
          <button class="button1 btn-remove" data-index="${index}" type="button">Remove</button>
          
          <!-- Toggle Switch -->
          <label class="switch">
            <input type="checkbox" class="toggle-active" data-index="${index}" ${item.isActive ? 'checked' : ''}>
            <span class="slider round"></span>
          </label>
        </div>
      </article>
    `;

    extensionsGrid.innerHTML += cardHTML;
  });
}

// We store extensions in a global variable so we can modify it
let allExtensions = [];

// Modify loadExtensions to save the data
async function loadExtensions() {
  try {
    const response = await fetch('./data.json');
    allExtensions = await response.json();
    renderCards(allExtensions);
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

// Event Delegation for Remove & Toggle actions
extensionsGrid.addEventListener('click', (event) => {
  // 1. Check if "Remove" button was clicked
  if (event.target.classList.contains('btn-remove')) {
    const indexToRemove = event.target.dataset.index;
    
    // Remove 1 item at that index array
    allExtensions.splice(indexToRemove, 1);
    
    // Re-render the cards!
    renderCards(allExtensions);
  }
});

// Listener for Toggling Active state
extensionsGrid.addEventListener('change', (event) => {
  if (event.target.classList.contains('toggle-active')) {
    const indexToToggle = event.target.dataset.index;
    
    // Toggle the boolean value
    allExtensions[indexToToggle].isActive = event.target.checked;
    console.log('Updated extensions:', allExtensions);
  }
});

// Select the filter buttons
const btnAll = document.getElementById('filter-all');
const btnActive = document.getElementById('filter-active');
const btnInactive = document.getElementById('filter-inactive');

// Filter: Show All
btnAll.addEventListener('click', () => {
  renderCards(allExtensions);
});

// Filter: Show Active Only
btnActive.addEventListener('click', () => {
  const activeOnly = allExtensions.filter(item => item.isActive === true);
  renderCards(activeOnly);
});

// Filter: Show Inactive Only
btnInactive.addEventListener('click', () => {
  const inactiveOnly = allExtensions.filter(item => item.isActive === false);
  renderCards(inactiveOnly);
});

const themeToggleBtn = document.querySelector('.theme-toggle');
const themeIcon = themeToggleBtn.querySelector('img');

themeToggleBtn.addEventListener('click', () => {
  // Toggle the light-theme class on body
  document.body.classList.toggle('light-theme');

  // Swap the icon image depending on current theme
  if (document.body.classList.contains('light-theme')) {
    themeIcon.src = './assets/images/icon-moon.svg';
    themeIcon.alt = 'Switch to dark theme';
  } else {
    themeIcon.src = './assets/images/icon-sun.svg';
    themeIcon.alt = 'Switch to light theme';
  }
});

// Helper to update active filter button styling
function setActiveFilter(clickedBtn) {
  // Remove .active-filter from all buttons in the group
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active-filter');
  });

  // Add .active-filter to the button that was just clicked
  clickedBtn.classList.add('active-filter');
}

// Update your filter click listeners to call the helper:
btnAll.addEventListener('click', (e) => {
  setActiveFilter(e.target);
  renderCards(allExtensions);
});

btnActive.addEventListener('click', (e) => {
  setActiveFilter(e.target);
  const activeOnly = allExtensions.filter(item => item.isActive === true);
  renderCards(activeOnly);
});

btnInactive.addEventListener('click', (e) => {
  setActiveFilter(e.target);
  const inactiveOnly = allExtensions.filter(item => item.isActive === false);
  renderCards(inactiveOnly);
});
// Run when page loads
loadExtensions();