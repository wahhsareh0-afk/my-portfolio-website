function handleSubmit(e) {
  e.preventDefault();
  const form    = e.target;
  const name    = form.querySelector('input[type="text"]').value.trim();
  const email   = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector('textarea').value.trim();
  const subject = encodeURIComponent('Portfolio enquiry from ' + name);
  const body    = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  window.location.href = 'mailto:wahhsareh0@gmail.com?subject=' + subject + '&body=' + body;
  const btn = document.getElementById('submit-btn');
  if (btn) {
    btn.textContent = 'Opening your email client ✓';
    btn.disabled = true;
    setTimeout(function () {
      btn.textContent = 'Send message';
      btn.disabled = false;
      form.reset();
    }, 3000);
  }
}
