// ===== Form booking =====
(function () {
  const form   = document.getElementById('bookingForm');
  const pick   = document.getElementById('pickDate');
  const drop   = document.getElementById('dropDate');
  const type   = document.getElementById('boatType');
  const result = document.getElementById('bookingResult');
  const alertB = document.getElementById('bookingAlert');

  // Tanggal tidak boleh sebelum hari ini
  const today = new Date();
  const iso = today.getFullYear() + '-' +
              String(today.getMonth() + 1).padStart(2, '0') + '-' +
              String(today.getDate()).padStart(2, '0');
  pick.min = iso;
  drop.min = iso;

  // Drop-off tidak boleh sebelum pick-up
  pick.addEventListener('change', function () {
    drop.min = pick.value || iso;
    if (drop.value && drop.value < pick.value) drop.value = pick.value;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      result.classList.remove('d-none');
      alertB.className = 'alert alert-warning mb-0';
      alertB.textContent = 'Lengkapi pick-up date dan drop-off date terlebih dahulu.';
      return;
    }
    const days = Math.round((new Date(drop.value) - new Date(pick.value)) / 86400000) + 1;
    result.classList.remove('d-none');
    alertB.className = 'alert alert-info mb-0';
    alertB.textContent = 'Mencari ' + (type.value || 'semua tipe kapal') + ' dari ' + pick.value +
                         ' sampai ' + drop.value + ' (' + days + ' hari)...';
  });
})();

// ===== Counter animasi saat terlihat di layar =====
(function () {
  const counters = document.querySelectorAll('.tz-counter');

  function run(el) {
    const target = Number(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(p * target).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.4 });

  counters.forEach(function (c) { io.observe(c); });
})();

// ===== Hentikan video saat modal ditutup =====
document.getElementById('videoModal').addEventListener('hidden.bs.modal', function () {
  document.getElementById('promoVideo').pause();
});

// ===== Contact form =====
(function () {
  const form = document.getElementById('contactForm');
  const box  = document.getElementById('contactResult');
  const msg  = document.getElementById('contactAlert');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    box.classList.remove('d-none');
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      msg.className = 'alert alert-warning mb-0';
      msg.textContent = 'Lengkapi semua kolom dengan benar terlebih dahulu.';
      return;
    }
    msg.className = 'alert alert-success mb-0';
    msg.textContent = 'Terima kasih! Pesan Anda sudah terkirim.';
    form.reset();
    form.classList.remove('was-validated');
  });
})();
