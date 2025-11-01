const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');

function showError(input, message) {
  const group = input.parentElement;
  const small = group.querySelector('small');
  small.innerText = message;
  small.style.display = 'block';
  input.style.borderColor = 'red';
}

function showSuccess(input) {
  const group = input.parentElement;
  const small = group.querySelector('small');
  small.style.display = 'none';
  input.style.borderColor = 'green';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  // Name validation
  if (nameInput.value.trim() === '') {
    showError(nameInput, 'Name is required');
    valid = false;
  } else {
    showSuccess(nameInput);
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailInput.value)) {
    showError(emailInput, 'Enter a valid email');
    valid = false;
  } else {
    showSuccess(emailInput);
  }

  // Password validation
  if (passwordInput.value.length < 6) {
    showError(passwordInput, 'Password must be at least 6 characters');
    valid = false;
  } else {
    showSuccess(passwordInput);
  }

  // Confirm Password
  if (confirmInput.value !== passwordInput.value) {
    showError(confirmInput, 'Passwords do not match');
    valid = false;
  } else {
    showSuccess(confirmInput);
  }

  // If valid, redirect
  if (valid) {
    localStorage.setItem('username', nameInput.value);
    window.location.href = 'welcome.html';
  }
});
