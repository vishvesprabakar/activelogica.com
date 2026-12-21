// Dark Mode Toggle Functionality - Brittany Chiang Style
document.addEventListener('DOMContentLoaded', function() {
    // Create the toggle container
    const toggleContainer = document.createElement('div');
    toggleContainer.className = 'theme-toggle-container';
    
    // Create the toggle button
    const toggleButton = document.createElement('button');
    toggleButton.className = 'theme-toggle-button';
    toggleButton.setAttribute('aria-label', 'Toggle dark mode');
    toggleButton.innerHTML = `
        <div class="toggle-icon light-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
        </div>
        <div class="toggle-icon dark-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
        </div>
    `;
    
    toggleContainer.appendChild(toggleButton);
    
    // Insert the toggle container directly in the navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.appendChild(toggleContainer);
    }
    
    // Check for saved user preference
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggleButton.classList.add('dark-mode');
    }
    
    // Toggle theme function
    function toggleTheme() {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            toggleButton.classList.remove('dark-mode');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleButton.classList.add('dark-mode');
        }
    }
    
    // Add event listener
    toggleButton.addEventListener('click', toggleTheme);
    
    // Update social media links
    updateSocialMediaLinks();
});

// Function to update social media links
function updateSocialMediaLinks() {
    const socialLinks = document.querySelectorAll('.social-links');
    
    socialLinks.forEach(function(socialLinksContainer) {
        // Clear existing links
        socialLinksContainer.innerHTML = '';
        
        // Add Instagram link
        const instagramLink = document.createElement('a');
        instagramLink.href = 'https://www.instagram.com/fitknot/?hl=en';
        instagramLink.target = '_blank';
        instagramLink.rel = 'noopener noreferrer';
        instagramLink.innerHTML = '<i class="fab fa-instagram"></i>';
        instagramLink.setAttribute('aria-label', 'Instagram');
        socialLinksContainer.appendChild(instagramLink);
        
        // Add LinkedIn link
        const linkedinLink = document.createElement('a');
        linkedinLink.href = 'https://www.linkedin.com/company/activelogica-lifescience-innovations-pvt.-ltd./about/';
        linkedinLink.target = '_blank';
        linkedinLink.rel = 'noopener noreferrer';
        linkedinLink.innerHTML = '<i class="fab fa-linkedin-in"></i>';
        linkedinLink.setAttribute('aria-label', 'LinkedIn');
        socialLinksContainer.appendChild(linkedinLink);
    });
}
