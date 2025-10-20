document.addEventListener('DOMContentLoaded', function() {
    const colorIcon = document.querySelector('.couleur-icon');
    const colorBtns = document.querySelectorAll('.changeur-couleurs .btn');
    const darkLightBtn = document.querySelector('.sombre-clair');

    const savedPrimaryColor = localStorage.getItem('primaryColor');
    const savedSecondaryColor = localStorage.getItem('secondaryColor');
    const savedBgColor = localStorage.getItem('bgColor');
    const savedHue = localStorage.getItem('hue') || "220";
    
    if (savedPrimaryColor && savedSecondaryColor && savedBgColor) {
        document.documentElement.style.setProperty('--hue', savedHue);
        document.documentElement.style.setProperty('--nav-main', savedPrimaryColor);
        document.documentElement.style.setProperty('--switchers-main', savedSecondaryColor);
        document.documentElement.style.setProperty('--light-bg', savedBgColor);
        
        document.documentElement.style.setProperty('--dark-bg', `hsl(${savedHue}, 30%, 13%)`);
        document.documentElement.style.setProperty('--dark-nav-main', `hsl(${savedHue}, 60%, 38%)`);
        document.documentElement.style.setProperty('--dark-switchers-main', `hsl(${savedHue}, 65%, 30%)`);

        colorBtns.forEach(btn => {
            if (btn.getAttribute('data-color') === savedPrimaryColor) {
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

    var swiper = new Swiper(".slide-content", {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        loopFillGroupWithBlank: true,
        loopAdditionalSlides: 3,
        centerSlide: true,
        grabCursor: true,
        speed: 1000,
        effect: "slide",
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        mousewheel: {
            enabled: true,
            sensitivity: 1,
            thresholdDelta: 50,
            thresholdTime: 300,
            forceToAxis: true
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            520: {
                slidesPerView: 2,
            },
            950: {
                slidesPerView: 3,
            },
        },
    });

    const swiperContainer = document.querySelector('.slide-content');
    
    swiperContainer.addEventListener('mouseenter', function() {
        swiper.autoplay.stop();
    });
    
    swiperContainer.addEventListener('mouseleave', function() {
        swiper.autoplay.start();
    });
    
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
        
        const primaryColor = this.getAttribute('data-color');
        const secondaryColor = this.getAttribute('data-secondary');
        const bgColor = this.getAttribute('data-bg');
        
        const hueMatch = primaryColor.match(/hsl\((\d+)/);
        const hue = hueMatch ? hueMatch[1] : "220";
        
        document.documentElement.style.setProperty('--hue', hue);
        document.documentElement.style.setProperty('--nav-main', primaryColor);
        document.documentElement.style.setProperty('--switchers-main', secondaryColor);
        document.documentElement.style.setProperty('--light-bg', bgColor);
        
        document.documentElement.style.setProperty('--dark-bg', `hsl(${hue}, 30%, 13%)`);
        document.documentElement.style.setProperty('--dark-nav-main', `hsl(${hue}, 60%, 38%)`);
        document.documentElement.style.setProperty('--dark-switchers-main', `hsl(${hue}, 65%, 30%)`);
        
        localStorage.setItem('primaryColor', primaryColor);
        localStorage.setItem('secondaryColor', secondaryColor);
        localStorage.setItem('bgColor', bgColor);
        localStorage.setItem('hue', hue);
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

        setTimeout(() => {
            swiper.update();
        }, 300);
    });
});

document.querySelectorAll('a[href^="#student-gallery"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 1,
                behavior: 'smooth'
            });
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        mirror: true,
        offset: 100 
    });

    const swiper = new Swiper('.swiper', {
        slidesPerView: 3,
        spaceBetween: 25,
        loop: true,
        centerSlide: true,
        fade: true,
        grabCursor: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            520: {
                slidesPerView: 2,
            },
            950: {
                slidesPerView: 3,
            },
        },
        on: {
            slideChange: function () {
                AOS.refresh();
            }
        }
    });
});

function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 200;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 10 + 5;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;
        
        container.appendChild(particle);
    }
}

document.addEventListener('DOMContentLoaded', createParticles);

document.head.insertAdjacentHTML('beforeend', `
`);