/* New Year greeting: a string of lights and a card at the top of the hub and
 * the two app pages. It comes and goes by itself every year, by the date in
 * Indonesia (WIB): 20 December up to and including 4 January.
 * To change the days, edit FROM and UNTIL. Without JavaScript nothing shows.
 * Preview: ?season=2027-01-01 acts as if it were that day; ?season=off hides it.
 *
 * Place: right after the element with data-season on each page
 * (data-season="oren" or "jabrik" picks who greets).
 */
(function () {
  var FROM = 1220, UNTIL = 104; // month × 100 + day
  var me = document.currentScript, spot = document.querySelector('[data-season]');
  if (!me || !spot) return;
  var q = (/[?&]season=([\w-]+)/.exec(location.search) || [])[1];
  if (q === 'off') return;
  var now = q ? new Date(q + 'T00:00:00Z') : new Date(Date.now() + 7 * 36e5);
  if (isNaN(now)) return;
  var day = (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  if (day < FROM && day > UNTIL) return;
  var arrived = day <= UNTIL, year = now.getUTCFullYear() + (arrived ? 0 : 1);
  var base = me.src.replace(/season\.js.*$/, '');
  var jabrik = spot.getAttribute('data-season') === 'jabrik';
  var pic = jabrik ? 'jabrik-sains/art/jabrik.webp" width="360" height="327'
                   : 'img/season-oren.webp" width="226" height="253';

  var css = document.createElement('style');
  css.textContent =
    '.season{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;margin:6px 0 18px;padding:40px 18px 14px;' +
    'border-radius:20px;background:linear-gradient(#2B2A5E,#5B3F86);color:#FFFAF0;text-align:left;box-shadow:0 3px 0 rgba(0,0,0,.35)}' +
    '.season svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}' +
    '.season>img{position:relative;width:92px;height:auto;flex:none}' +
    '.season p{position:relative;margin:0;font-size:16px;line-height:1.45;color:#FFFAF0}' +
    '.season b{display:block;font:700 24px/1.2 "Baloo 2",-apple-system,Segoe UI,Roboto,sans-serif;color:#FFCE59;margin-bottom:3px}' +
    '.season .on{animation:season 2.4s ease-in-out infinite}.season .on.b{animation-delay:-.8s}.season .on.c{animation-delay:-1.6s}' +
    '@keyframes season{50%{opacity:.45}}' +
    '@media (max-width:639px){.season .fire,.season i{display:none}.season>img{width:76px}.season b{font-size:22px}}.season i{font-style:normal}' +
    '@media (min-width:640px){.season{padding:44px 24px 16px}.season b{font-size:28px}.season>img{width:104px}}' +
    '@media (prefers-reduced-motion:reduce){.season .on{animation:none}}@media print{.season{display:none}}';
  document.head.appendChild(css);

  // Lights: loops of wire 120 wide, repeated across any width.
  var cols = ['#FF7A6B', '#FFCE59', '#81E5C9', '#7CC4FF'], wire = '', bulbs = '', i, k;
  for (i = 0; i < 10; i++) {
    var x = i * 120;
    wire += 'M' + x + ' 4Q' + (x + 60) + ' 34 ' + (x + 120) + ' 4';
    for (k = 0; k < 3; k++) {
      var t = (k + 0.5) / 3, bx = x + 120 * t, by = 4 + 60 * t * (1 - t);
      bulbs += '<ellipse class="on ' + ['', 'b', 'c'][(i + k) % 3] + '" cx="' + bx + '" cy="' + (by + 7) +
        '" rx="4.6" ry="6.4" fill="' + cols[(i * 3 + k) % 4] + '"/><rect x="' + (bx - 2.5) + '" y="' + (by - 1.5) +
        '" width="5" height="4" rx="1" fill="#1D1B45"/>';
    }
  }
  function burst(cx, cy, r, c, cls) {
    var d = '';
    for (var a = 0; a < 12; a++) {
      var s = Math.sin(a * Math.PI / 6), o = Math.cos(a * Math.PI / 6), e = a % 2 ? 0.7 : 1;
      d += 'M' + (cx + s * r * 0.35).toFixed(1) + ' ' + (cy + o * r * 0.35).toFixed(1) +
           'L' + (cx + s * r * e).toFixed(1) + ' ' + (cy + o * r * e).toFixed(1);
    }
    return '<path class="on ' + cls + '" d="' + d + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round" fill="none"/>';
  }
  var art = '<svg aria-hidden="true">' +
    '<svg x="100%" y="0" width="1" height="1" overflow="visible"><g class="fire" opacity=".38">' +
    burst(-62, 78, 34, '#FFCE59', '') + burst(-150, 108, 20, '#81E5C9', 'b') + burst(-14, 122, 18, '#FF9A8B', 'c') +
    '</g></svg><path d="' + wire + '" stroke="#1D1B45" stroke-width="2.5" fill="none"/>' + bulbs + '</svg>';

  var who = jabrik ? ['Dari Jabrik Sains untuk Bapak dan Ibu Guru.', 'From Jabrik Sains, to every teacher.']
                   : ['Dari Oren dan teman-teman di Eramuse House.', 'From Oren and friends at Eramuse House.'];
  var hello = arrived
    ? ['Selamat Tahun Baru ' + year + '!', 'Happy New Year ' + year + '!']
    : ['Selamat berlibur!', "Season's greetings!"];
  var line = arrived
    ? ['Semoga tahun ini penuh hal baru untuk dipelajari. ', 'May this year bring many new things to learn. ']
    : ['Sampai jumpa di tahun ' + year + ' dengan semangat baru. ', 'See you in ' + year + ', ready for new things to learn. '];

  var box = document.createElement('div');
  box.className = 'season';
  box.innerHTML = art + '<img src="' + base + pic + '" alt="">' +
    ['id', 'en'].map(function (l, n) {
      return '<p lang="' + l + '"><b>' + hello[n] + '</b>' + line[n] + '<i>' + who[n] + '</i></p>';
    }).join('');
  spot.parentNode.insertBefore(box, spot.nextSibling);
})();
