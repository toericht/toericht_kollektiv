/* Galerie "was war?": Klick auf ein Bild öffnet die Großansicht mit Vor/Zurück.
   Ohne JavaScript öffnen die Links einfach das Bild selbst. */
(function () {
  var list = document.querySelector('.gallery');
  if (!list || typeof HTMLDialogElement === 'undefined') return;
  var links = Array.prototype.slice.call(list.querySelectorAll('.gallery-item a'));
  if (!links.length) return;

  var en = document.documentElement.lang === 'en';
  var L = en
    ? { close: 'close', prev: 'previous image', next: 'next image', dialog: 'image view' }
    : { close: 'schließen', prev: 'vorheriges bild', next: 'nächstes bild', dialog: 'bildansicht' };

  var dlg = document.createElement('dialog');
  dlg.className = 'gallery-lightbox';
  dlg.setAttribute('aria-label', L.dialog);
  dlg.innerHTML =
    '<img alt="">' +
    '<button type="button" class="gl-close" aria-label="' + L.close + '">×</button>' +
    '<button type="button" class="gl-prev" aria-label="' + L.prev + '">‹</button>' +
    '<button type="button" class="gl-next" aria-label="' + L.next + '">›</button>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('img');
  var cur = 0;
  var multi = links.length > 1;
  dlg.querySelector('.gl-prev').hidden = !multi;
  dlg.querySelector('.gl-next').hidden = !multi;

  function show(i) {
    cur = (i + links.length) % links.length;
    var a = links[cur], thumb = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
      dlg.showModal();
    });
  });

  dlg.querySelector('.gl-close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.gl-prev').addEventListener('click', function () { show(cur - 1); });
  dlg.querySelector('.gl-next').addEventListener('click', function () { show(cur + 1); });
  // Klick auf den dunklen Rand schließt
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (!multi) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // Wischen auf dem Handy
  var x0 = null;
  dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (x0 === null || !multi) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
