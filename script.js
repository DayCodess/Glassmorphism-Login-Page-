// Password toggle
const pwd = document.getElementById('password');
const eye = document.getElementById('togglePwd');

eye.addEventListener('click', () => {
  const isPwd = pwd.type === 'password';
  pwd.type = isPwd ? 'text' : 'password';
  eye.textContent = isPwd ? 'Hide' : 'Show';
  eye.setAttribute('aria-pressed', isPwd ? 'true' : 'false');
});

// Simple validation
document.querySelector('form').addEventListener('submit', (e) => {
  const email = document.getElementById('email');
  if (!email.value || !email.checkValidity() || !pwd.value || pwd.value.length < 6) {
    e.preventDefault();
    [email, pwd].forEach(el => {
      if (!el.checkValidity()) {
        el.parentElement.style.boxShadow = '0 0 0 6px rgba(255,107,107,0.18), 0 12px 30px rgba(255,107,107,0.22)';
        el.parentElement.style.borderColor = 'rgba(255,107,107,0.7)';
      } else {
        el.parentElement.style.boxShadow = '';
        el.parentElement.style.borderColor = '';
      }
    });
  }
});
