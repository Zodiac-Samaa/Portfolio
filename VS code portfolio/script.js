//toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

//scroll sections
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a')

window.onscroll = () => {

    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            // active navbar links
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*="' + id + '"]').classList.add('active');
            });
        }
    });
    //sticky header
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);
}

// typewriter animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.typewriter').forEach(el => {
    observer.observe(el);
});

const contactForm = document.querySelector('.contact form');
if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const actionUrl = contactForm.action;

        try {
            const response = await fetch(actionUrl, {
                method: 'POST',
                body: formData,
                mode: 'cors'
            });

            if (response.ok) {
                contactForm.reset();
                alert('Thanks! Your message was sent. Returning to the site now.');
                window.location.href = window.location.origin + window.location.pathname;
            } else {
                alert('Submission failed. Please try again or refresh the page.');
            }
        } catch (error) {
            alert('Unable to send the form right now. Please check your connection and try again.');
            console.error('Form submit error:', error);
        }
    });
}
