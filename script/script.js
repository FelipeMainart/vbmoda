// ===========================
// MENU MOBILE
// ===========================

const menuBtn = document.getElementById('menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {

    nav.classList.toggle('active');

    if(nav.classList.contains('active')){
        menuBtn.innerHTML = '✕';
    }else{
        menuBtn.innerHTML = '☰';
    }

});

// ===========================
// SCROLL SUAVE
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior:'smooth'
        });

        nav.classList.remove('active');
        menuBtn.innerHTML = '☰';

    });

});

// ===========================
// HEADER SCROLL
// ===========================

const header = document.getElementById('header');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        header.classList.add('scrolled');

    }else{

        header.classList.remove('scrolled');

    }

});

// ===========================
// FAQ ACCORDION
// ===========================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {

        item.classList.toggle('open');

    });

});

// ===========================
// ANIMAÇÃO AO ROLAR
// ===========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},{
    threshold:0.15
});

const hiddenElements = document.querySelectorAll(
`
.card,
.produto,
.sobre-texto,
.sobre-imagem,
.faq-item,
.instagram,
.cta
`
);

hiddenElements.forEach(el => {

    el.classList.add('hidden');

    observer.observe(el);

});

// ===========================
// EFEITO PARALLAX HERO
// ===========================

window.addEventListener('scroll', () => {

    const hero = document.querySelector('.hero');

    if(!hero){
        return;
    }

    let scroll = window.pageYOffset;

    hero.style.backgroundPositionY =
        scroll * 0.5 + 'px';

});

// ===========================
// BOTÕES COM RIPPLE
// ===========================

const buttons = document.querySelectorAll(
'.btn-primary, .btn-secondary'
);

buttons.forEach(button => {

    button.addEventListener('click', function(e){

        let circle = document.createElement('span');

        let diameter = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        let radius = diameter / 2;

        circle.style.width =
            circle.style.height =
            `${diameter}px`;

        circle.style.left =
            `${e.clientX - this.offsetLeft - radius}px`;

        circle.style.top =
            `${e.clientY - this.offsetTop - radius}px`;

        circle.classList.add('ripple');

        const ripple = this.getElementsByClassName('ripple')[0];

        if(ripple){
            ripple.remove();
        }

        this.appendChild(circle);

    });

});

