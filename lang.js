/* Arabic / English switch. Default is Arabic; the choice is remembered. */
(function () {
  var KEY = 'pf-lang';
  var de = document.documentElement;

  function apply(lang) {
    var en = lang === 'en';
    de.lang = en ? 'en' : 'ar';
    de.dir = en ? 'ltr' : 'rtl';
    de.setAttribute('data-lang', lang);

    var nodes = document.querySelectorAll('[data-ar]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var v = el.getAttribute(en ? 'data-en' : 'data-ar');
      if (v === null) continue;
      if (el.tagName === 'META') { el.setAttribute('content', v); }
      else if (el.tagName === 'IMG') { el.setAttribute('alt', v); }
      else { el.textContent = v; }
    }

    var aria = document.querySelectorAll('[data-aria-ar]');
    for (var j = 0; j < aria.length; j++) {
      var av = aria[j].getAttribute(en ? 'data-aria-en' : 'data-aria-ar');
      if (av !== null) aria[j].setAttribute('aria-label', av);
    }

    var btns = document.querySelectorAll('[data-set-lang]');
    for (var k = 0; k < btns.length; k++) {
      var on = btns[k].getAttribute('data-set-lang') === lang;
      btns[k].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  apply(de.getAttribute('data-lang') === 'en' ? 'en' : 'ar');

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== document) {
      if (t.getAttribute && t.getAttribute('data-set-lang')) {
        apply(t.getAttribute('data-set-lang'));
        save(t.getAttribute('data-set-lang'));
        return;
      }
      t = t.parentNode;
    }
  });

  window.addEventListener('pageshow', function () {
    var s = null;
    try { s = localStorage.getItem(KEY); } catch (e) {}
    if (s && s !== de.getAttribute('data-lang')) apply(s);
  });
})();
