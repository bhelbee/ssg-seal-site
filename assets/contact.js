// Builds "email me" links at runtime so the address isn't sitting in the page for scrapers.
(function () {
  var u = ['shelby', 'seale17'].join(''), d = ['gmail', 'com'].join('.');
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    var subject = el.getAttribute('data-contact') || 'Hello from ssgseale.com';
    el.setAttribute('href', 'mailto:' + u + '@' + d + '?subject=' + encodeURIComponent(subject));
  });
})();
