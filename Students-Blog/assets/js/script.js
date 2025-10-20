const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) =>{
    e.preventDefault()
    emailjs.sendForm('service_16j4l59','template_xp4ceyh','#contact-form', 'qjZTp3etf4PJRvgGx')

    .then(() =>{
        contactMessage.textContent = 'Message envoyé avec succès ✅'

        setTimeout(() => {
            contactMessage.textContent = ''
        }, 5000)

        contactForm.reset()
    }, () =>{
        contactMessage.textContent = 'Message non envoyé ❌'
    })
}
contactForm.addEventListener('submit', sendEmail)
    

const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                 : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll',scrollUp)

const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
             sectionTop = current.offsetTop - 58,
             sectionId = current.getAttribute('id'),
             sectionsClass = document.querySelector('.nav_list a[href*=' + sectionId + ']')
             
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
})

sr.reveal('.profil, .contact_form')
sr.reveal('.info',{origin: 'left', delay: 800})
sr.reveal('.skills',{origin: 'left', delay: 1000})
sr.reveal('.about',{origin: 'right', delay: 1200})
sr.reveal('.projects_card, .services_card, .cursus_card',{interval: 100})

document.addEventListener('DOMContentLoaded', function() {
    const colorIcon = document.querySelector('.couleur-icon');
    const colorBtns = document.querySelectorAll('.changeur-couleurs .btn');
    const darkLightBtn = document.querySelector('.sombre-clair');
    
    const savedHue = localStorage.getItem('hue');
    
    if (savedHue) {
        document.documentElement.style.setProperty('--hue', savedHue);
        
        colorBtns.forEach(btn => {
            if (btn.getAttribute('data-hue') === savedHue) {
                btn.classList.add('active');
            }
        });
    }
    
    const isDark = localStorage.getItem('darkTheme') === 'true';
    
    if (isDark) {
        document.body.classList.add('dark-theme');
        const icon = darkLightBtn.querySelector('i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    
    colorIcon.addEventListener('click', function() {
        colorIcon.classList.toggle('open');
    });
    
    document.addEventListener('click', function(e) {
        if (!colorIcon.contains(e.target)) {
            colorIcon.classList.remove('open');
        }
    });
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            colorBtns.forEach(button => button.classList.remove('active'));
            this.classList.add('active');
            
            const hue = this.getAttribute('data-hue');
            
            localStorage.setItem('hue', hue);
            
            document.documentElement.style.setProperty('--hue', hue);
        });
    });
    
    darkLightBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('darkTheme', isDark);
        
        const icon = darkLightBtn.querySelector('i');
        if (document.body.classList.contains('dark-theme')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
});