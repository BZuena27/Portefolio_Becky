document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // move focus for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });

  // Background video: support a playlist and fallback formats
  const video = document.getElementById('bgVideo');
  if (video) {
    const playlist = [
      "./public/vidéo/bouygues_bcg.mp4",
      "./public/vidéo/bouygues_bcg.MOV"
    ];
    let idx = 0;

    const setSrc = (src) => {
      video.pause();
      // remove existing sources
      while (video.firstChild) video.removeChild(video.firstChild);
      const source = document.createElement('source');
      source.src = src;
      // try to set MIME based on extension
      if (src.match(/\.mp4$/i)) source.type = 'video/mp4';
      else if (src.match(/\.mov$/i)) source.type = 'video/quicktime';
      video.appendChild(source);
      video.load();
    };

    const tryPlayCurrent = () => {
      setSrc(playlist[idx]);
      video.play().catch(() => {
        // if cannot play, try next in playlist
        idx = (idx + 1) % playlist.length;
        if (idx === 0) return; // avoid loop if nothing playable
        tryPlayCurrent();
      });
    };

    // advance playlist on end
    video.addEventListener('ended', () => {
      idx = (idx + 1) % playlist.length;
      setSrc(playlist[idx]);
      video.play().catch(() => {});
    });

    // start (some browsers need interaction); try after short delay
    setTimeout(tryPlayCurrent, 300);
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => obs.observe(r));
  } else {
    // Fallback: make all visible
    reveals.forEach(r => r.classList.add('visible'));
  }
});
