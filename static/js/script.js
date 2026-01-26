/* ============================================================
   MAIN SCRIPT - LIGHTWEIGHT & CLEAN
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       ELEMENT CACHE
    ========================== */
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("navMenu");
    const links = document.querySelectorAll(".nav-link");

    /* ==========================
       NAVBAR & HAMBURGER
    ========================== */
    toggle?.addEventListener("click", () => {
        toggle.classList.toggle("active");
        menu.classList.toggle("active");
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            menu.classList.remove("active");
        });
    });

    /* ==========================
       SCROLL EFFECT (1 EVENT ONLY)
    ========================== */
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        navbar?.classList.toggle("shrink", scrollY > 80);

        links.forEach(link => {
            const target = document.querySelector(link.getAttribute("href"));
            if (!target) return;

            const top = target.offsetTop - 120;
            const bottom = top + target.offsetHeight;

            link.classList.toggle("active", scrollY >= top && scrollY < bottom);
        });
    });

    /* ==========================
       FADE-UP ANIMATION (1 OBSERVER)
    ========================== */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => e.isIntersecting && e.target.classList.add("show"));
    }, { threshold: 0.2 });

    document.querySelectorAll(".fade-up, .vm-card").forEach(el => observer.observe(el));

    /* ==========================
       HERO SLIDER (SINGLE SOURCE)
    ========================== */
   initAutoSlider(".hero-slider .slide", 4000, "#next", "#prev");

    /* ==========================
       PRODUCT INTERACTION
    ========================== */
    const productImage = document.getElementById("mainImage");
    const title = document.getElementById("title");
    const price = document.getElementById("price");
    const desc = document.getElementById("desc");
    const shopee = document.getElementById("shopee-link");

    document.querySelectorAll(".product .thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

            title.textContent = thumb.dataset.title;
            price.textContent = thumb.dataset.price;
            desc.textContent = thumb.dataset.desc;
            shopee.href = thumb.dataset.shopee;

            productImage.classList.remove("rotate-in");
            productImage.src = thumb.dataset.img;
            productImage.offsetWidth;
            productImage.classList.add("rotate-in");
        });
    });

    /* ==========================
       COUNTER (RAF – LIGHT)
    ========================== */
    document.querySelectorAll(".counter").forEach(counter => {
        const target = +counter.dataset.target;
        let current = 0;

        const run = () => {
            current += target / 60;
            counter.innerText = Math.floor(current);
            if (current < target) requestAnimationFrame(run);
            else counter.innerText = target;
        };
        run();
    });

});

/* ============================================================
   SLIDER UTILITY (REUSABLE)
============================================================ */
function initAutoSlider(slideSelector, delay = 4000, nextSel, prevSel) {
    const slides = document.querySelectorAll(slideSelector);
    if (!slides.length) return;

    let index = 0, timer;

    const show = i => {
        slides.forEach(s => s.classList.remove("active"));
        slides[i].classList.add("active");
    };

    const start = () => {
        timer = setInterval(() => {
            index = (index + 1) % slides.length;
            show(index);
        }, delay);
    };

    const reset = () => {
        clearInterval(timer);
        start();
    };

    document.querySelector(nextSel)?.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        show(index);
        reset();
    });

    document.querySelector(prevSel)?.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        show(index);
        reset();
    });

    show(index);
    start();
}

/* ==============================
   INFINITE SLIDER + RESET TIMER
============================== */
const track = document.getElementById("track");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

/* CARD ASLI */
let cards = [...document.querySelectorAll(".testimoni-card")];
let cardWidth = cards[0].offsetWidth + 20;

/* DUPLIKASI CARD (ANTI KOSONG) */
cards.forEach(card=>{
    track.appendChild(card.cloneNode(true));
});

let index = 0;
let autoTimer;

/* ==============================
   SLIDER CORE
============================== */
function update(){
    track.style.transform = `translateX(-${index * cardWidth}px)`;
}

function nextSlide(){
    index++;
    update();

    if(index === cards.length){
        setTimeout(()=>{
            track.style.transition = "none";
            index = 0;
            update();
            track.offsetHeight;
            track.style.transition = "transform .5s ease";
        },500);
    }
}

function prevSlide(){
    if(index === 0){
        track.style.transition = "none";
        index = cards.length;
        update();
        track.offsetHeight;
        track.style.transition = "transform .5s ease";
    }
    index--;
    update();
}

/* ==============================
   AUTO SLIDE (RESETTABLE)
============================== */
function startAuto(){
    clearTimeout(autoTimer);
    autoTimer = setTimeout(()=>{
        nextSlide();
        startAuto();
    },5000); // 5 DETIK PENUH
}

/* ==============================
   EVENTS
============================== */
next.onclick = ()=>{
    nextSlide();
    startAuto();
};

prev.onclick = ()=>{
    prevSlide();
    startAuto();
};

window.addEventListener("resize",()=>{
    cardWidth = cards[0].offsetWidth + 20;
    track.style.transition="none";
    update();
    track.offsetHeight;
    track.style.transition="transform .5s ease";
});

/* START AUTO */
startAuto();

/* ==============================
   MODAL (AMAN UNTUK CLONE)
============================== */
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalText = document.getElementById("modalText");
const close = document.querySelector(".close");

track.addEventListener("click", e=>{
    const card = e.target.closest(".testimoni-card");
    if(!card) return;

    modalImg.src = card.dataset.img;
    modalName.textContent = card.dataset.name;
    modalRole.textContent = card.dataset.role;
    modalText.textContent = card.dataset.text;
    modal.classList.add("active");

    startAuto(); // reset timer saat klik card
});

close.onclick = ()=> modal.classList.remove("active");
modal.onclick = e=>{
    if(e.target === modal) modal.classList.remove("active");
};