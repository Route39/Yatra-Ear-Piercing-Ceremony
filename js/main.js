/* =========================================================
   Ear Piercing Ceremony — 3D 2-Page Flip Book Controller
   ========================================================= */
(function () {
  let rmContainer;

  function openBook(targetHash) {
    if (!rmContainer) return;
    rmContainer.classList.add('rm-open');
    if (targetHash && window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function closeBook() {
    if (!rmContainer) return;
    rmContainer.classList.remove('rm-open');
    if (window.location.hash) {
      history.replaceState(null, '', '#');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    rmContainer = document.getElementById('rm-container');

    document.querySelectorAll('.rm-button-open').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        openBook('#/invitation');
      });
    });

    document.querySelectorAll('.rm-close').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        closeBook();
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && rmContainer.classList.contains('rm-open')) {
        closeBook();
      }
    });

    const hash = window.location.hash;
    if (hash === '#/invitation' || hash === '#/details') {
      openBook(hash);
    }
  });
})();
