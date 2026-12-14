// Batch 01 has no new registration deadline. The form controls submissions.
function updateRegistrationWindow() {
  const closed = false;
  document.querySelectorAll('[data-registration-panel], [data-registration-payment]').forEach(element => {
    element.hidden = closed;
  });
  document.querySelectorAll('[data-registration-closed]').forEach(element => {
    element.hidden = !closed;
  });
}

updateRegistrationWindow();
window.addEventListener('pageshow', updateRegistrationWindow);
