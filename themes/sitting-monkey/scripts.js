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

// Le singe : il saute de bouton en bouton pendant qu'on fait défiler, puis s'assoit.
(function () {
  var main = document.querySelector('main'), singe = main.querySelector('.singe'), corps = singe.querySelector('img');
  var branches = [].slice.call(main.querySelectorAll('.lien')), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ici = 0, but = 0, enVol = false, choisi = -1, sens = 1;
  function place(i) {
    var b = main.getBoundingClientRect(), l = branches[i];
    var y = 0, n = l; while (n && n !== main) { y += n.offsetTop; n = n.offsetParent; }
    return [b.width * (i % 2 ? .34 : .74), y + 1];
  }
  var pose = function (p) { return 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px) scaleX(' + sens + ')'; };
  function assis() { singe.style.transform = pose(place(ici)); }
  function saute() {
    if (enVol || ici === but) return;
    if (calme || !singe.animate) { ici = but; return assis(); }
    var reste = Math.abs(but - ici), suivant = ici + (but > ici ? 1 : -1), a = place(ici), b = place(suivant), images = [];
    // plus il est en retard, plus il se dépêche
    sens = b[0] > a[0] ? 1 : -1;
    var haut = 46, d = b[1] - a[1];
    for (var k = 0; k <= 16; k++) {
      var t = k / 16;
      images.push({ transform: pose([a[0] + (b[0] - a[0]) * t, a[1] + d * t - 4 * haut * t * (1 - t)]) + ' rotate(' + (-16 * Math.sin(2 * Math.PI * t)).toFixed(1) + 'deg)' });
    }
    enVol = true;
    singe.animate(images, { duration: reste > 2 ? 190 : 430, easing: 'linear' }).onfinish = function () {
      ici = suivant; enVol = false; assis();
      branches[ici].animate([{ transform: 'none' }, { transform: 'translateY(5px)' }, { transform: 'translateY(-1px)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
      corps.animate([{ transform: 'scale(1.14,.8)' }, { transform: 'scale(.96,1.07)' }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
      saute();
    };
  }
  function vise() {
    var vh = innerHeight, fin = document.documentElement.scrollHeight - vh, p = fin > 0 ? Math.min(1, Math.max(0, scrollY / fin)) : 0;
    var ligne = vh * (.36 + .46 * p), mieux = 1e9;
    if (choisi >= 0) but = choisi;
    else branches.forEach(function (l, i) {
      var r = l.getBoundingClientRect(), e = Math.abs(r.top + r.height / 2 - ligne);
      if (e < mieux) { mieux = e; but = i; }
    });
    saute();
  }
  // à la souris ou au clavier, il rejoint le bouton choisi
  branches.forEach(function (l, i) {
    l.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { choisi = i; vise(); } });
    l.addEventListener('focus', function () { if (l.matches(':focus-visible')) { choisi = i; vise(); } });
  });
  addEventListener('scroll', function () { choisi = -1; vise(); }, { passive: true });
  function pret() { if (!enVol) assis(); singe.style.visibility = 'visible'; }
  addEventListener('resize', pret);
  addEventListener('load', function () { pret(); vise(); });
  if (document.fonts) document.fonts.ready.then(pret);
})();
