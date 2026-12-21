import { v4 as uuidv4 } from 'uuid';
import { prepareDialog } from './dialog.js';
import { addCheckin, getCheckins } from './state.js';
import { validateField, validateForm } from './validation.js';

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });

export function initCheckin({ form, dialog, counter }) {
  prepareDialog(dialog);
  const confirmText = dialog.querySelector('#confirm-text');
  const submit = form.querySelector('button[type="submit"]');

  form.querySelectorAll('input[required]').forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validateForm(form)) return;

    const checkin = {
      id: uuidv4(),
      surname: form.elements.surname.value.trim(),
      dob: form.elements.dob.value,
      at: new Date(),
    };

    submit.disabled = true;
    try {
      const response = await fetch('/api/checkins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkin),
      });
      if (!response.ok) throw new Error(`Check-in failed: ${response.status}`);
      const { room } = await response.json();

      addCheckin(checkin);
      const count = getCheckins().length;
      counter.textContent = `${count} checked in today`;
      confirmText.textContent = `Checked in at ${timeFormat.format(checkin.at)}. Please wait near ${room}.`;
      form.reset();
      dialog.showModal();
    } catch (error) {
      confirmText.textContent = 'We could not check you in. Please go to reception.';
      dialog.showModal();
    } finally {
      submit.disabled = false;
    }
  });
}
