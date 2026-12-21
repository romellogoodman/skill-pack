import 'whatwg-fetch';
import { initCheckin } from './checkin.js';
import { initFaq } from './faq.js';
import { initHeader } from './header.js';

initHeader(document.getElementById('top-bar'));
initFaq(document.querySelector('.faq'));
initCheckin({
  form: document.getElementById('checkin-form'),
  dialog: document.getElementById('confirm-dialog'),
  counter: document.getElementById('clock-in-count'),
});
