export function initFaq(root) {
  const toggles = Array.from(root.querySelectorAll('.faq-toggle'));

  toggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const body = document.getElementById(toggle.getAttribute('aria-controls'));
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      body.hidden = open;
    });
  });
}
