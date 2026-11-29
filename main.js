// Dropdown terbuka saat hover, memakai API Bootstrap
(function () {
  const mq = window.matchMedia('(min-width: 992px)');

  document.querySelectorAll('.tz-navbar .dropdown').forEach(function (item) {
    const toggle = item.querySelector('[data-bs-toggle="dropdown"]');
    const dd = bootstrap.Dropdown.getOrCreateInstance(toggle);

    item.addEventListener('mouseenter', function () { if (mq.matches) dd.show(); });
    item.addEventListener('mouseleave', function () { if (mq.matches) dd.hide(); });
  });
})();
