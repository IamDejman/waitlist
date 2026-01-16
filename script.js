// Waitlist Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('waitlistForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            childrenCount: document.getElementById('childrenCount').value,
            safetyConcern: document.getElementById('safetyConcern').value,
            timestamp: new Date().toISOString()
        };

        // Store in localStorage for demo purposes
        // In production, you would send this to a backend API
        let waitlistData = JSON.parse(localStorage.getItem('kPhoneWaitlist') || '[]');
        waitlistData.push(formData);
        localStorage.setItem('kPhoneWaitlist', JSON.stringify(waitlistData));

        // Log to console for demo purposes
        console.log('New waitlist signup:', formData);

        // Hide form and show success message
        form.style.display = 'none';
        successMessage.style.display = 'block';

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Optional: Send data to backend
        // sendToBackend(formData);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add entrance animations for feature cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply animation to feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Function to send data to backend (placeholder)
// Uncomment and modify when you have a backend endpoint
/*
async function sendToBackend(formData) {
    try {
        const response = await fetch('YOUR_BACKEND_API_ENDPOINT', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log('Success:', result);
    } catch (error) {
        console.error('Error:', error);
        alert('There was an error submitting your information. Please try again.');
    }
}
*/

// Phone number formatting (Nigerian format)
document.getElementById('phone')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');

    // Format as Nigerian phone number
    if (value.length > 0) {
        if (value.startsWith('234')) {
            // Already has country code
            if (value.length > 13) value = value.slice(0, 13);
        } else if (value.startsWith('0')) {
            // Local format
            if (value.length > 11) value = value.slice(0, 11);
        } else {
            // Add leading 0 if needed
            if (value.length > 10) value = value.slice(0, 10);
        }
    }

    e.target.value = value;
});

// Email validation
document.getElementById('email')?.addEventListener('blur', function(e) {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email)) {
        e.target.style.borderColor = 'var(--emergency-color)';
    } else {
        e.target.style.borderColor = 'var(--border-color)';
    }
});

// Add active state to nav when scrolling
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = 'var(--shadow-md)';
    } else {
        nav.style.boxShadow = 'var(--shadow-sm)';
    }
});
