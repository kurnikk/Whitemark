const headerBtn = document.querySelector('.header__burger');
const headerEl = document.querySelector('.header');

headerBtn.addEventListener('click', function (e) {
    headerEl.classList.toggle('header--open');
});