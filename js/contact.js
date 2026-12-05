const form = document.getElementById('nf-contact-form');
if (form && window.fetch && window.FormData) {
  const status = document.getElementById('nf-form-status');
  const button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const data = new FormData(form);
    button.disabled = true; button.textContent = 'Sending...';
    status.className = ''; status.textContent = 'Submitting your inquiry...';
    try {
      const response = await fetch(form.action, {method:'POST', body:data, headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      status.className = 'nf-form-success';
      status.textContent = 'Thank you for reaching out! Your inquiry has been received. I look forward to learning more about your practice and will be in touch soon.';
      form.reset();
    } catch (error) {
      status.className = 'nf-form-error';
      status.textContent = 'Your submission could not be confirmed. Please try again or email nurtureflow.tech@gmail.com.';
    } finally {
      button.disabled = false; button.textContent = 'Send my inquiry'; status.focus();
    }
  });
}
