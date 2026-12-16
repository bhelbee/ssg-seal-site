// Builds "email me" links at runtime so the address isn't sitting in the page for scrapers.
(function () {
  var u = ['shelby', 'seale17'].join(''), d = ['gmail', 'com'].join('.'), addr = u + '@' + d;
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    var subject = el.getAttribute('data-contact') || 'Hello from ssgseale.com';
    el.setAttribute('href', 'mailto:' + addr + '?subject=' + encodeURIComponent(subject));
  });
  document.querySelectorAll('[data-contact-text]').forEach(function (el) { el.textContent = addr; });
  document.querySelectorAll('[data-copy-email]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(addr).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy address'; }, 2000); });
    });
  });
})();
