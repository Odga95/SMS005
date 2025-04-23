const menuIcon = document.querySelector('.menu-small');
const menuIcon2 = document.querySelector('.icon');
var widthScreen = 0;

document.addEventListener("DOMContentLoaded", function () {

  menuIcon.addEventListener('click', menuOpen);

  CalScreen();

});


function menuOpen() {
  console.log('click')
  const display = document.querySelector('.menu').style.display;
  if (!display || display === 0) {
    document.querySelector('.menu').style.display = 'block'
    setTimeout(() => {
      document.querySelector('.menu').style.opacity = '1'
    }, 2);
    document.querySelector('.fa-x').style.color = '#ff0049'
    document.querySelector('.fa-bars').style.color = 'transparent'
  }
  else {
    document.querySelector('.menu').style.opacity = ''
    setTimeout(() => {
      document.querySelector('.menu').style.display = ''
    }, 1);
    document.querySelector('.fa-bars').style.color = '#ff0049'
    document.querySelector('.fa-x').style.color = 'transparent'
  }
}


// Banner Slider
$(function () {
  $('.bxslider').bxSlider({
    mode: 'fade',
    captions: true,
    slideWidth: 3900, // tamaño de slider
    auto: true, // para que sea automatico
    keyboardEnabled: true, // para que puedas cambiar con
    space: 7000
  });
});

function CalScreen() {

  if (window.matchMedia('(min-width: 992px)').matches) {
    console.log('La pantalla tiene al menos 992 píxeles de ancho');
    widthScreen = 3;
  }
  else if (window.matchMedia('(min-width: 769px)').matches) {
    widthScreen = 2;
  }
  else {
    widthScreen = 1;
  }
  
  // Swiper Cards
  const swiper = new Swiper('.swiper', {
    // Optional parameters
  
    slidesPerView: widthScreen,
    spaceBetween: 0,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    slidesPerGroup: 1,
    loop: true,
    loopFillGroupWhithBlank: true,
    pagination: {
      el: '.swiper-pagination',
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
}