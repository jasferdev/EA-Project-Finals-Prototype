/* ============================================
   MANUFACTURING PLANT MANAGEMENT SYSTEM
   JAVASCRIPT - PAGE NAVIGATION & INTERACTIVITY
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    setupNavigation();
    setupInteractivity();
});

/**
 * Setup navigation between pages
 */
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the page to show
            const pageId = this.getAttribute('data-page');
            
            // Remove active class from all nav items and pages
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Add active class to clicked nav item and corresponding page
            this.classList.add('active');
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
        });
    });
}

/**
 * Setup interactive elements
 */
function setupInteractivity() {
    setupButtons();
    setupSearch();
    setupTableActions();
}

/**
 * Setup button interactions
 */
function setupButtons() {
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logout functionality would redirect to login page');
                // In a real application, this would clear session and redirect
                // window.location.href = '/login';
            }
        });
    }

    // Notification button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            alert('You have 3 unread notifications');
            // In a real application, this would show a notification dropdown
        });
    }

    // Primary action buttons
    const primaryBtns = document.querySelectorAll('.btn-primary');
    primaryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            alert(`Action: ${action}\n\nThis would open a form or dialog in a real application.`);
        });
    });

    // Refresh buttons
    const refreshBtns = document.querySelectorAll('.refresh-btn');
    refreshBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                this.style.transform = 'rotate(0deg)';
            }, 1000);
            alert('Data refreshed!');
        });
    });

    // Save buttons in settings
    const saveBtns = document.querySelectorAll('.settings-section .btn-primary');
    saveBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Settings saved successfully!');
        });
    });
}

/**
 * Setup search functionality
 */
function setupSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            
            // Filter table rows if on production or employees page
            const tableRows = document.querySelectorAll('.data-table tbody tr');
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });

            // Filter equipment cards if on equipment page
            const equipmentCards = document.querySelectorAll('.equipment-card');
            equipmentCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }
}

/**
 * Setup table action buttons
 */
function setupTableActions() {
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const rowData = row.cells[0].textContent; // Get first cell (ID)
            alert(`Actions for: ${rowData}\n\nEdit, Delete, View Details, or Print`);
        });
    });
}

/**
 * Add animations to stat cards on page load
 */
function animateStatCards() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * Update dashboard data (simulated)
 */
function updateDashboardData() {
    // This would be called periodically to fetch and update real data
    const timestamp = new Date().toLocaleTimeString();
    console.log(`Dashboard data updated at ${timestamp}`);
}

// Call animation on page load
window.addEventListener('load', animateStatCards);

// Simulate periodic data updates
setInterval(updateDashboardData, 30000); // Update every 30 seconds
