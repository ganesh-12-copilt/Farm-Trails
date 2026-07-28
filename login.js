document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('email-error');
  const passwordError = document.getElementById('password-error');
  const togglePassword = document.getElementById('togglePassword');
  const loginBtn = document.getElementById('loginBtn');
  const btnText = document.getElementById('btnText');
  const loader = document.getElementById('loader');

  togglePassword.addEventListener('click', function() {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      togglePassword.textContent = '🔒';
    } else {
      passwordInput.type = 'password';
      togglePassword.textContent = '👁️';
    }
  });

  emailInput.addEventListener('blur', function() {
    if (!validateEmail(emailInput.value)) {
      emailError.style.display = 'block';
    } else {
      emailError.style.display = 'none';
    }
  });

  passwordInput.addEventListener('blur', function() {
    if (passwordInput.value.length < 6) {
      passwordError.style.display = 'block';
    } else {
      passwordError.style.display = 'none';
    }
  });

  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;

    if (!validateEmail(emailInput.value)) {
      emailError.style.display = 'block';
      isValid = false;
    } else {
      emailError.style.display = 'none';
    }

    if (passwordInput.value.length < 6) {
      passwordError.style.display = 'block';
      isValid = false;
    } else {
      passwordError.style.display = 'none';
    }

    if (isValid) {
      btnText.style.display = 'none';
      loader.style.display = 'inline-block';
      loginBtn.disabled = true;

      setTimeout(function() {
        if (emailInput.value === 'demo@farmtrails.com' && passwordInput.value === 'demo123') {
          window.location.href = 'index.html';
        } else {
          alert('Invalid credentials. Please try again.\n\nUse demo@farmtrails.com / demo123 for testing');
          btnText.style.display = 'inline-block';
          loader.style.display = 'none';
          loginBtn.disabled = false;
        }
      }, 1500);
    }
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  const rememberedEmail = localStorage.getItem('rememberedEmail');
  if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    document.getElementById('remember').checked = true;
  }
});
