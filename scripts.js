// Onglets : une catégorie visible à la fois (sans JS, tout reste affiché).
(function () {
  var nav = document.querySelector('.section-nav');
  if (!nav) return;
  var tabs = Array.prototype.slice.call(nav.querySelectorAll('a[data-tab]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('data-tab')); });
  if (!tabs.length) return;
  document.documentElement.classList.add('js-tabs');
  nav.setAttribute('role', 'tablist');

  function show(id, focusPanel) {
    var found = false;
    tabs.forEach(function (t, i) {
      var on = t.getAttribute('data-tab') === id;
      if (on) found = true;
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.classList.toggle('is-active', on);
      if (panels[i]) {
        panels[i].setAttribute('role', 'tabpanel');
        panels[i].classList.toggle('is-active', on);
      }
    });
    if (!found) show(tabs[0].getAttribute('data-tab'));
    if (focusPanel && history.replaceState) history.replaceState(null, '', '#' + id);
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      show(t.getAttribute('data-tab'), true);
    });
  });

  var start = (location.hash || '').replace('#', '');
  show(start || tabs[0].getAttribute('data-tab'));
})();
