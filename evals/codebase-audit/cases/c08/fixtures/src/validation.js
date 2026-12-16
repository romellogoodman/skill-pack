export function validateField(input) {
  const field = input.closest('.field');
  const valid = input.value.trim() !== '';
  field.classList.toggle('field--invalid', !valid);
  input.setAttribute('aria-invalid', String(!valid));
  return valid;
}

export function validateForm(form) {
  const inputs = Array.from(form.querySelectorAll('input[required]'));
  const results = inputs.map(validateField);
  const firstInvalid = inputs[results.indexOf(false)];
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}
