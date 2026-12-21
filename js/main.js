// ActiveLogica Website JavaScript

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // WhatsApp chat button (only on contact page)
    const whatsappButton = document.querySelector('.whatsapp-button');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function() {
            window.open('https://wa.me/919744129432', '_blank');
        });
    }
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            // Email validation
            const emailField = form.querySelector('input[type="email"]');
            if (emailField && emailField.value) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailField.value)) {
                    isValid = false;
                    emailField.classList.add('error');
                }
            }
            
            if (isValid) {
                // In a real implementation, this would submit the form
                // For now, just show a success message
                const formMessage = document.createElement('div');
                formMessage.className = 'form-message success';
                formMessage.textContent = 'Form submitted successfully! We will contact you soon.';
                
                const existingMessage = form.querySelector('.form-message');
                if (existingMessage) {
                    form.removeChild(existingMessage);
                }
                
                form.appendChild(formMessage);
                form.reset();
            } else {
                const formMessage = document.createElement('div');
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Please fill in all required fields correctly.';
                
                const existingMessage = form.querySelector('.form-message');
                if (existingMessage) {
                    form.removeChild(existingMessage);
                }
                
                form.appendChild(formMessage);
            }
        });
    });
});

// Testimonial Slider (if needed)
function initTestimonialSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-card');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    // Hide all slides except the first one
    for (let i = 1; i < totalSlides; i++) {
        slides[i].style.display = 'none';
    }
    
    // Function to show the next slide
    function nextSlide() {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].style.display = 'block';
    }
    
    // Function to show the previous slide
    function prevSlide() {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        slides[currentSlide].style.display = 'block';
    }
    
    // Add navigation buttons if there are multiple slides
    if (totalSlides > 1) {
        const testimonialContainer = document.querySelector('.testimonial-container');
        
        const prevButton = document.createElement('button');
        prevButton.className = 'slider-btn prev-btn';
        prevButton.innerHTML = '&lt;';
        prevButton.addEventListener('click', prevSlide);
        
        const nextButton = document.createElement('button');
        nextButton.className = 'slider-btn next-btn';
        nextButton.innerHTML = '&gt;';
        nextButton.addEventListener('click', nextSlide);
        
        testimonialContainer.appendChild(prevButton);
        testimonialContainer.appendChild(nextButton);
    }
}

// Call the function when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if testimonial section exists
    if (document.querySelector('.testimonial-container')) {
        initTestimonialSlider();
    }
});
