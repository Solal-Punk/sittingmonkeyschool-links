// Le fil : un seul, de la photo au bouton doré qui ouvre le site.
(function () {
  var main = document.querySelector('main'), path = main.querySelector('.fil path');
  var avatar = main.querySelector('.avatar'), site = main.querySelector('.site');
  function trace() {
    var b = main.getBoundingClientRect(), a = avatar.getBoundingClientRect(), r = site.getBoundingClientRect(), w = b.width;
    var x = a.right - b.left - 2, y = a.top - b.top + a.height * .55, fin = r.top - b.top + r.height / 2;
    path.setAttribute('d', 'M' + x + ' ' + y + 'C' + (w + 6) + ' ' + (y - 10) + ' ' + (w + 4) + ' ' + (y + (fin - y) * .7) + ' ' + w * .9 + ' ' + fin);
  }
  trace();
  addEventListener('resize', trace);
  addEventListener('load', trace);
  if (document.fonts) document.fonts.ready.then(trace);
})();
