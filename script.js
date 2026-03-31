/**
 * AKASH MARRIAGE HALL - Main Logic
 */

// State Management
const state = {
    isLoggedIn: false,
    currentUser: null,
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupNavbar();
    setupScrollAnimations();
    setupForms();
    setupScrollSpy();
});

// Scroll Spy Logic
function setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Trigger when 50% of section is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active from all
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active to the corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// Auth Logic
function checkAuth() {
    const savedUser = localStorage.getItem('akash_marriage_hall_user');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        state.isLoggedIn = true;
        updateUIForAuth();
    }
}

function updateUIForAuth() {
    const authContainer = document.getElementById('auth-btn-container');
    const bookingGuard = document.getElementById('booking-guard');
    const bookingFormArea = document.getElementById('booking-form-area');

    if (state.isLoggedIn) {
        // Update Navbar
        authContainer.innerHTML = `
            <div class="user-profile">
                <span class="user-name">Welcome, ${state.currentUser.name.split(' ')[0]}</span>
                <button class="nav-btn small-btn" onclick="handleLogout()">Sign Out</button>
            </div>
        `;

        // Unlock Booking Form
        bookingGuard.classList.add('hidden');
        bookingFormArea.classList.remove('hidden');
    } else {
        // Reset Navbar
        authContainer.innerHTML = `<button class="nav-btn" onclick="openAuthModal()">Sign In</button>`;

        // Lock Booking Form
        bookingGuard.classList.remove('hidden');
        bookingFormArea.classList.add('hidden');
    }
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;

    if (!email || !pass) {
        alert("Please fill in all fields.");
        return;
    }

    // SIMULATED LOGIN
    const user = {
        name: email.split('@')[0].toUpperCase(),
        email: email
    };

    localStorage.setItem('akash_marriage_hall_user', JSON.stringify(user));
    state.currentUser = user;
    state.isLoggedIn = true;

    updateUIForAuth();
    closeAuthModal();
    alert(`Welcome back, ${user.name}!`);
}

function handleSignup() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const pass = document.getElementById('signup-password').value;

    if (!name || !email || !pass) {
        alert("Please fill in all fields.");
        return;
    }

    // SIMULATED SIGNUP
    const user = {
        name: name,
        email: email
    };

    localStorage.setItem('akash_marriage_hall_user', JSON.stringify(user));
    state.currentUser = user;
    state.isLoggedIn = true;

    updateUIForAuth();
    closeAuthModal();
    alert(`Account created successfully! Welcome, ${name}.`);
}

function handleLogout() {
    localStorage.removeItem('akash_marriage_hall_user');
    state.currentUser = null;
    state.isLoggedIn = false;
    updateUIForAuth();
    alert("Logged out successfully.");
}

// Modal Control
const authModal = document.getElementById('auth-modal');

function openAuthModal() {
    authModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Stop scrolling
}

function closeAuthModal() {
    authModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Resume scrolling
}

window.onclick = function(event) {
    if (event.target == authModal) {
        closeAuthModal();
    }
}

function toggleAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginBtn = document.getElementById('login-tab-btn');
    const signupBtn = document.getElementById('signup-tab-btn');

    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        loginBtn.classList.add('active');
        signupBtn.classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        loginBtn.classList.remove('active');
        signupBtn.classList.add('active');
    }
}

// Navbar Scroll Effect
function setupNavbar() {
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => {
        observer.observe(el);
    });

    // Animate section headings automatically
    document.querySelectorAll('.section-title, .section-subtitle, .gallery-item, .booking-card, .contact-card').forEach((el) => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Form Handlers
function setupForms() {
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const date = document.getElementById('event-date').value;
            const guests = document.getElementById('event-guests').value;
            const type = document.getElementById('event-type').value;

            alert(`Thank you, ${state.currentUser.name}! Booking request for ${type} on ${date} (Approx. ${guests} guests) has been received. Our team will contact you shortly.`);
            bookingForm.reset();
        });
    }
}
