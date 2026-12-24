// Site search: the old site sent queries to Google limited to its own address.
// This does the same for wherever the site is hosted (for example GitHub Pages).
document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('form.site-search');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    var box = form.querySelector('input[name="q"]');
    var path = location.pathname.replace(/\/(zh|en)\/[^\/]*$/, '');
    var site = location.hostname + path;
    if (box && box.value && box.value.indexOf('site:') === -1) {
      box.value = box.value + ' site:' + site;
    }
  });
});
