/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('navmenu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.navlink')

const linkAction = () =>{
   const navMenu = document.getElementById('navmenu')
   // When we click on each nav link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))
/*=============== NAVBAR SCROLL EFFECT ===============*/
const header = document.getElementById('header')

const scrollNavbar = () => {
   if(window.scrollY >= 50){
      header.style.backgroundColor = 'transparent'
   } else {
      header.style.backgroundColor = ''
   }
}

window.addEventListener('scroll', scrollNavbar)

/*======== sa what can offer ni sya ===============*/
const cards = document.querySelectorAll('.process-card');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100 * parseInt(entry.target.dataset.step));
                }
            });
        }, observerOptions);

        cards.forEach(card => {
            observer.observe(card);
        });

        // Add click interaction
        cards.forEach(card => {
            card.addEventListener('click', function() {
                // Remove active class from all cards
                cards.forEach(c => c.style.border = 'none');
                
                // Add visual feedback to clicked card
                this.style.border = '2px solid #9333ea';
                
                setTimeout(() => {
                    this.style.border = 'none';
                }, 1000);
            });
        });

        function revealSkills() {
    const cards = document.querySelectorAll('.skill__item');
    const triggerBottom = window.innerHeight * 0.9; 

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {
            card.classList.add('is-visible');
        } else {
            
            card.classList.remove('is-visible');
        }
    });
}


window.addEventListener('scroll', revealSkills);


revealSkills();

/*=========GMAIL ===============*/

// 1. Link the EmailJS SDK in your HTML <head>: 
// <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>

(function() {
    emailjs.init("YOUR_PUBLIC_KEY");
})();

const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    submitBtn.innerHTML = 'Sending... <i class="ri-loader-4-line"></i>';

    
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
        .then(() => {
            alert("Message sent! I will get back to you soon at jaimebansil123@gmail.com.");
            submitBtn.innerHTML = 'Submit <i class="ri-send-plane-line"></i>';
            contactForm.reset();
        }, (error) => {
            alert("Oops! Something went wrong. Please try again.");
            submitBtn.innerHTML = 'Error! Try Again';
            console.log('FAILED...', error);
        });
});