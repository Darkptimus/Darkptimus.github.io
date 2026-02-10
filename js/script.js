document.addEventListener('DOMContentLoaded', function() {

  //Sandwich button
  const menuBtn = document.querySelector('.menu-btn');
  //Mobile navbar
  const mainNav = document.querySelector('.main-nav');

  menuBtn.addEventListener('click', function() {
    mainNav.classList.toggle('active');
  });
});