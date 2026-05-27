/* ========================================
GALERIA
======================================== */

function scrollGallery(id, direction){

  const container = document.getElementById(id);

  const scrollAmount = 350;

  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });

}

/* ========================================
MENU MOBILE
======================================== */

const menuToggle = document.getElementById("menuToggle");

const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {

  nav.classList.toggle("active");

});

/* ========================================
HEADER SCROLL
======================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.classList.add("header-scrolled");

  }else{

    header.classList.remove("header-scrolled");

  }

});

/* ========================================
SCROLL REVEAL
======================================== */

const reveals = document.querySelectorAll(
  ".card, .gallery-card, .hero-text, .hero-image"
);

function revealElements(){

  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {

    const elementTop = element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){

      element.classList.add("reveal");
      element.classList.add("active");

    }

  });

}

window.addEventListener("scroll", revealElements);

revealElements();
