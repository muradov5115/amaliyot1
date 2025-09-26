const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('login-button');
const loginForm = document.getElementById('login-form');
const errorMsg = document.getElementById('error-msg');
const CORRECT_USER = 'Abdulaziz';
const CORRECT_PASS = '102gentra';
function checkInputs() {
  const u = usernameInput.value.trim();
  const p = passwordInput.value;
  if (u && p) {
    loginButton.disabled = false;
    loginButton.classList.add('enabled');
  } else {
    loginButton.disabled = true;
    loginButton.classList.remove('enabled');
  }
}
usernameInput.addEventListener('input', checkInputs);
passwordInput.addEventListener('input', checkInputs);
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const u = usernameInput.value.trim();
  const p = passwordInput.value;
  if (!u) {
    showError('ID adam yozallami');
    return;
  }
  if (!p) {
    showError('Parolli km yozadi chumo');
    return;
  }
  if (u === CORRECT_USER && p === CORRECT_PASS) {
    alert('Kirdin chort');
  } else {
    showError('Aldama togri parol kirit chort');
  }
});
function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.style.visibility = 'visible';
}