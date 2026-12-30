const buttons = document.querySelectorAll('.accordion-btn');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    const panel = button.nextElementSibling;
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', !panel.hidden);
  });
});
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const filter = button.dataset.filter;

    cards.forEach(function (card) {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// dark mode, saved so it stays when you change pages
const themeBtn = document.querySelector('#theme-btn');

function setTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
}

setTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', function () {
  const isDark = !document.body.classList.contains('dark');
  setTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// contact form validation
const form = document.querySelector('#contact-form');

function showError(id, message) {
  document.querySelector('#' + id + '-error').textContent = message;
}

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    showError('name', name ? '' : 'Please enter your name.');
    showError('email', emailPattern.test(email) ? '' : 'Please enter a valid email, like name@example.com.');
    showError('message', message ? '' : 'Please write a message.');

    const success = document.querySelector('#success');
    success.textContent = '';

    if (name && emailPattern.test(email) && message) {
      success.textContent = 'Thanks, ' + name + '! Your form is complete. (Demo site: nothing is sent.)';
      form.reset();
    }
  });
}
