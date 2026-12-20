// Mobile menu toggle.
(function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.navls');
  if (!burger || !menu) return;

  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close on link click.
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Time in the current role, counted to today (same rule as _includes/duration.html).
(function () {
  var now = new Date();
  document.querySelectorAll('[data-start]').forEach(function (el) {
    var parts = el.getAttribute('data-start').split('-');
    var total = now.getFullYear() * 12 + now.getMonth() + 1
      - (parseInt(parts[0], 10) * 12 + parseInt(parts[1], 10)) + 1;
    if (!(total > 0)) return;
    var years = Math.floor(total / 12);
    var months = total % 12;
    var out = [];
    if (years) out.push(years + (years === 1 ? ' yr' : ' yrs'));
    if (months) out.push(months + (months === 1 ? ' mo' : ' mos'));
    el.textContent = out.join(' ');
  });
})();
