/* Links to the MP4 stay usable when scripting is disabled. */
(() => {
  const player = document.querySelector("video");
  if (!player) return;
  let pendingStart = 0;
  function seek() {
    if (pendingStart !== null && player.readyState >= 1) {
      player.currentTime = pendingStart;
      pendingStart = null;
    }
  }
  player.addEventListener("loadedmetadata", seek);
  document.querySelectorAll("[data-seek]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      pendingStart = Number(link.dataset.seek);
      seek();
      const started = player.play();
      if (started) started.catch(() => { player.focus(); });
      player.scrollIntoView({block:"nearest"});
      player.focus({preventScroll:true});
    });
  });
})();
