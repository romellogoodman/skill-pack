import dialogPolyfill from 'dialog-polyfill';

export function prepareDialog(dialog) {
  if (typeof dialog.showModal !== 'function') {
    dialogPolyfill.registerDialog(dialog);
  }
  return dialog;
}
