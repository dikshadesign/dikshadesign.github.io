/*
 * One footer for every page: fills <footer data-site-footer></footer>.
 * Edit the copy here once; all pages pick it up.
 */
(function () {
  'use strict';

  var EMAIL = 'dikshashinde1104@gmail.com';
  var YEAR = new Date().getFullYear();

  var HTML =
    '<div class="sf-inner">' +
      '<div class="sf-top">' +
        '<div class="sf-copy">' +
          '<p class="sf-kicker">Get in touch</p>' +
          '<h2 class="sf-title">Let’s connect.</h2>' +
          '<p class="sf-note">I’m interested in opportunities to design meaningful interactions, solve complex problems and build experiences that work in the real world.</p>' +
        '</div>' +
        '<div class="sf-actions">' +
          '<a class="sf-email" href="mailto:' + EMAIL + '">' + EMAIL + ' <span aria-hidden="true">↗</span></a>' +
          '<button type="button" class="sf-copy-btn" data-email="' + EMAIL + '">Copy email</button>' +
        '</div>' +
      '</div>' +
      '<div class="sf-bottom">' +
        '<span>© ' + YEAR + ' Diksha Shinde · Interaction Designer · Designed &amp; built by me.</span>' +
        '<nav class="sf-links" aria-label="Footer">' +
          '<a href="index.html#work">Work</a>' +
          '<a href="about.html">About</a>' +
          '<a href="assets/Diksha-Shinde-CV.pdf" target="_blank" rel="noopener">Résumé ↗</a>' +
          // TODO: add LinkedIn once the profile URL is ready
          '<a href="#" class="sf-top-link">Back to top ↑</a>' +
        '</nav>' +
      '</div>' +
    '</div>';

  function init() {
    var f = document.querySelector('footer[data-site-footer]');
    if (!f) return;
    f.classList.add('sf');
    if (!f.id) f.id = 'contact';
    f.innerHTML = HTML;

    var btn = f.querySelector('.sf-copy-btn');
    btn.addEventListener('click', function () {
      var done = function () {
        btn.textContent = 'Copied ✓';
        setTimeout(function () { btn.textContent = 'Copy email'; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, function () { location.href = 'mailto:' + EMAIL; });
      else location.href = 'mailto:' + EMAIL;
    });

    f.querySelector('.sf-top-link').addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
