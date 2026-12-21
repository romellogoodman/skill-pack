const header = document.getElementById('site-header');
const main = document.querySelector('main');
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

function throttle(fn, wait) {
  let last = 0;
  let timer = null;
  return function throttled(...args) {
    const now = Date.now();
    const remaining = wait - (now - last);
    if (remaining <= 0) {
      clearTimeout(timer);
      timer = null;
      last = now;
      fn.apply(this, args);
    } else if (!timer) {
      timer = setTimeout(() => {
        last = Date.now();
        timer = null;
        fn.apply(this, args);
      }, remaining);
    }
  };
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    header.classList.add('is-fixed');
    main.style.paddingTop = header.offsetHeight + 'px';
  } else {
    header.classList.remove('is-fixed');
    main.style.paddingTop = '0px';
  }
});

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function scrollToTarget(target, duration) {
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, start + (end - start) * easeInOut(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    scrollToTarget(target, 500);
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mouseenter', () => {
    card.classList.add('is-hovered');
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('is-hovered');
  });
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    const wasOpen = item.classList.contains('is-open');
    faqItems.forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('is-open');
      question.setAttribute('aria-expanded', 'true');
    }
  });
});

const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  statusEl.classList.remove('is-error');
  statusEl.textContent = 'Sending…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
    });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const result = await response.json();
    statusEl.textContent = `Thanks. Your enquiry number is ${result.reference}.`;
    form.reset();
  } catch (error) {
    statusEl.classList.add('is-error');
    statusEl.textContent = 'That did not send. Please try again, or phone 01632 960114.';
  } finally {
    submitButton.disabled = false;
  }
});
