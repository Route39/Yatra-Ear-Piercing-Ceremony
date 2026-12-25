/* =========================================================
   Ear Piercing Ceremony — 3D 2-Page Flip Book Controller
   ========================================================= */
(function () {
  let rmContainer;
  let bgMusic;
  let musicToggle;
  let userPaused = false;

  function updateMusicUI() {
    if (!musicToggle || !bgMusic) return;
    const isPlaying = !bgMusic.paused && !bgMusic.muted;
    musicToggle.classList.toggle('is-playing', isPlaying);
    musicToggle.setAttribute('aria-pressed', String(isPlaying));
  }

  function playMusic() {
    if (!bgMusic || userPaused) return;
    bgMusic.muted = false;
    const p = bgMusic.play();
    if (p && typeof p.then === 'function') {
      p.then(updateMusicUI).catch(() => {
        updateMusicUI();
      });
    } else {
      updateMusicUI();
    }
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      userPaused = false;
      playMusic();
    } else {
      userPaused = true;
      bgMusic.pause();
      updateMusicUI();
    }
  }

  function openBook(targetHash) {
    if (!rmContainer) return;
    rmContainer.classList.add('rm-open');
    if (targetHash && window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
    if (!userPaused) playMusic();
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
    bgMusic = document.getElementById('bg-music');
    musicToggle = document.getElementById('music-toggle');

    if (musicToggle) {
      musicToggle.addEventListener('click', toggleMusic);
    }

    // Attempt immediate autoplay on page load
    playMusic();

    // Fallback: if browser blocks unmuted autoplay before gesture, start on first tap/click/key
    const unlockAudio = () => {
      if (bgMusic && bgMusic.paused && !userPaused) {
        playMusic();
      }
      if (bgMusic && !bgMusic.paused) {
        document.removeEventListener('pointerdown', unlockAudio);
        document.removeEventListener('touchstart', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
      }
    };
    document.addEventListener('pointerdown', unlockAudio, { passive: true });
    document.addEventListener('touchstart', unlockAudio, { passive: true });
    document.addEventListener('keydown', unlockAudio, { passive: true });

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
