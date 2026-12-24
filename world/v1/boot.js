/* Watchdog: if the 3D scene fails to start or takes too long, reveal the same page as plain text. */
(function (d, w) {
  'use strict';
  var b = d.body;
  var left = 22;

  w.dmText = function (why) {
    if (b.classList.contains('flat')) return;
    b.classList.add('flat', 'ready');
    b.classList.remove('dark');
    d.documentElement.classList.remove('night');
    var theme = d.querySelector('meta[name=theme-color]');
    if (theme) theme.content = '#E4E8EA';
    Array.prototype.forEach.call(d.querySelectorAll('[inert]'), function (e) {
      e.removeAttribute('inert');
    });
    var load = d.getElementById('load');
    if (load) load.remove();
    if (why && w.console) console.info(String(why.message || why));
  };

  w.addEventListener('error', function (e) {
    if (b.classList.contains('ready')) return;
    var target = e.target;
    if (target && target.tagName === 'SCRIPT' && target.id === 'dm-main') {
      w.dmText('The 3D could not be loaded');
      return;
    }
    if (/\/world\//.test(e.filename || '')) {
      w.dmText('The 3D could not start');
    }
  }, true);

  (function tick() {
    if (b.classList.contains('ready')) return;
    if (!d.hidden && --left < 0) return w.dmText('The 3D took too long to load');
    w.setTimeout(tick, 1000);
  })();
})(document, window);
