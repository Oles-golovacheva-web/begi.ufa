const toggle = document.querySelector('.menu-button');
const menu = document.querySelector('#navigation');
toggle.addEventListener('click', () => {
 const isOpen = toggle.getAttribute('aria-expanded') === 'true';
 toggle.setAttribute('aria-expanded', String(!isOpen));
 toggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
 menu.classList.toggle('is-open', !isOpen);
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
 menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Открыть меню');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
