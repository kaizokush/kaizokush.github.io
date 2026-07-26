// Mobile menu toggle — the only JavaScript the theme needs.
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
