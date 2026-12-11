/* =========================================================
   Ear Piercing Ceremony — 3D 2-Page Flip Book Controller
   ========================================================= */
(function () {
  let rmContainer;

  function isMobileView() {
    return window.innerWidth < 992;
  }

  function setMobilePanel(panelName) {
    if (!rmContainer) return;
    rmContainer.setAttribute('data-mobile-panel', panelName);
    document.querySelectorAll('.mobile-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.panel === panelName);
    });
  }

  function openBook(targetHash) {
    if (!rmContainer) return;
    if (isMobileView()) {
      setMobilePanel(targetHash === '#/details' ? 'details' : 'invitation');
    }
    rmContainer.classList.add('rm-open');
    if (targetHash && window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function closeBook() {
    if (!rmContainer) return;
    rmContainer.classList.remove('rm-open');
    if (isMobileView()) {
      setMobilePanel('cover');
    }
    if (window.location.hash) {
      history.replaceState(null, '', '#');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    rmContainer = document.getElementById('rm-container');
    setMobilePanel('cover');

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

    document.querySelectorAll('.mobile-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setMobilePanel(tab.dataset.panel);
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
