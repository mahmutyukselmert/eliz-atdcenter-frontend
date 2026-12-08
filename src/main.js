/* all için bu kısım kullanabilirim
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;
*/
//import Alert from 'bootstrap/js/dist/alert';
//import Button from 'bootstrap/js/dist/button';
import Carousel from "bootstrap/js/dist/carousel";
import Collapse from "bootstrap/js/dist/collapse";
import Dropdown from "bootstrap/js/dist/dropdown";
import Modal from "bootstrap/js/dist/modal";
//import Offcanvas from 'bootstrap/js/dist/offcanvas';
//import Popover from 'bootstrap/js/dist/popover';
//import ScrollSpy from 'bootstrap/js/dist/scrollspy';
//import Tab from "bootstrap/js/dist/tab";
//import Toast from 'bootstrap/js/dist/toast';
//import Tooltip from 'bootstrap/js/dist/tooltip';

// global erişim gerekiyorsa
window.bootstrap = {
  Carousel,
  Collapse,
  Dropdown,
  Modal,
};

import ScrollReveal from "scrollreveal";
document.addEventListener("DOMContentLoaded", function () {
  const sr = ScrollReveal({
    duration: 1000,
    origin: "top",
    distance: "50px",
    easing: "ease-in-out",
    reset: false,
  });
  sr.reveal(".scroll-reveal");
  sr.reveal(".scroll-reveal-bottom", { origin: "bottom", distance: "100px" });
  sr.reveal(".scroll-reveal-left", { origin: "left" });
  /*sr.reveal(".scroll-reveal-left-step-1", {
    origin: "left",
    distance: "100px",
  });
  sr.reveal(".scroll-reveal-left-step-2", {
    origin: "left",
    distance: "150px",
  });*/
  sr.reveal(".scroll-reveal-right", { origin: "right" });
  sr.reveal(".scroll-reveal-top", { origin: "top" });
});

import { initHeaderFixed } from './script/header-fixed.js';
import { initLogoSwap } from './script/logo-swap.js';
import { initScrollToTop } from './script/scroll-to-top.js';

document.addEventListener('DOMContentLoaded', function () {
  initHeaderFixed(10);
  initLogoSwap(10);
  initScrollToTop();
});

/* HERO Slider */
import SmartCarousel from "./script/slider.js";
document.addEventListener("DOMContentLoaded", () => {
  const smartSliders = document.querySelectorAll(
    '[data-module="smart-slider"]',
  );
  smartSliders.forEach((sliderEl) => {
    new SmartCarousel(sliderEl);
  });
});

//Counter Animation
//import './script/counter.js';

//Dropdown açılır menu
import './script/dropdown-navbar.js';

/* OFFCANVAS */
//import './script/offcanvas-menu.js';

/* Tema Değiştirici */
//import './script/theme-change.js';

// filter.js
// import "./script/filter.js";

//Thank You Modal
import AppModal from "./script/thank-you.js";
window.Notify = new AppModal();

import EmblaCarousel from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";

/* PartnersCarouselEmbla Slider */
document.addEventListener("DOMContentLoaded", function () {
  var emblaNodePartners = document.querySelector("#PartnersCarouselEmbla");
  if (!emblaNodePartners) return;

  var viewportNodePartners = emblaNodePartners.querySelector(".embla__viewport");

  var autoplayOptionsPartners = {
    delay: 2500, 
    stopOnMouseEnter: true,
    stopOnInteraction: false,
  };

  var emblaApiPartnersCarousel = EmblaCarousel(
    viewportNodePartners,
    {
      loop: true,
      align: "start",
      containScroll: "trimSnaps",
      dragFree: true 
    },
    [Autoplay(autoplayOptionsPartners)],
  );
});

import { animate, stagger } from "animejs";
document.querySelectorAll(".animation-text").forEach((title) => {
  
  title.innerHTML = title.textContent
    .split("")
    .map((char) => `<span>${char}</span>`)
    .join("");

  const spans = title.querySelectorAll("span");

  function animateIn() {
    animate(spans, {
      opacity: 1,
      translateY: 0,
      duration: 700,
      delay: stagger(20),
      easing: "easeOutExpo",
    });
  }

  function animateOut() {
    animate(spans, {
      opacity: 0,
      translateY: 40,
      duration: 400,
      delay: stagger(20),
      easing: "easeInExpo",
    });
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        animateIn();
      } else {
        animateOut();
      }
    },
    {
      threshold: 0.6,
    },
  );

  observer.observe(title);
});

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("videoModal");
  const frame = document.getElementById("videoFrame");
  document.querySelectorAll(".video-card").forEach(item => {
    item.addEventListener("click", function () {
      frame.src = this.dataset.video + "?autoplay=1";
    });
  });
  modal.addEventListener("hidden.bs.modal", function () {
    frame.src = "";
  });
});