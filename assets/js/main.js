(function () {
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (window.scrollY > 8) nav.classList.add('stuck');
    else nav.classList.remove('stuck');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var items = document.querySelectorAll('[data-reveal]');
  var revealAll = function () {
    items.forEach(function (el) { el.classList.add('in'); });
  };
  // failsafe: nothing may stay invisible for long, whatever happens to the observer
  setTimeout(revealAll, 2500);
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealAll();
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();
