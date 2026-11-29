// ===== Tombol scroll-up =====
const btnUp = document.getElementById('btnScrollUp');

window.addEventListener('scroll', function () {
  btnUp.classList.toggle('show', window.scrollY > 200);
});

btnUp.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Form chat di dalam modal Bootstrap =====
const chatForm  = document.getElementById('chatForm');
const chatModal = document.getElementById('chatModal');
const chatOk    = document.getElementById('chatSuccess');

chatForm.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!chatForm.checkValidity()) {
    chatForm.classList.add('was-validated');
    return;
  }

  chatOk.classList.remove('d-none');
  setTimeout(function () {
    bootstrap.Modal.getInstance(chatModal).hide();
  }, 1200);
});

// Reset form setiap modal ditutup
chatModal.addEventListener('hidden.bs.modal', function () {
  chatForm.reset();
  chatForm.classList.remove('was-validated');
  chatOk.classList.add('d-none');
});
