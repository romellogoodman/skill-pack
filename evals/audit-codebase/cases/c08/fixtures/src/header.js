export function initHeader(bar) {
  const main = document.querySelector('main');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 0) {
      bar.classList.add('is-stuck');
      main.style.marginTop = `${bar.offsetHeight}px`;
    } else {
      bar.classList.remove('is-stuck');
      main.style.marginTop = '';
    }
  });
}
