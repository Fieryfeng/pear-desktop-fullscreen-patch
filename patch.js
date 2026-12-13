/* To be pasted at the bottom of file Appdata\Local\Programs\youtube-music\resources\dist\renderer\*.js every update */

window.addEventListener('DOMContentLoaded', () => {
  const observer = new MutationObserver(() => {
    const sidePanel = document.querySelector('ytmusic-player-page #side-panel[inert]');
    if (sidePanel) {
      sidePanel.removeAttribute('inert');
    }
  });

  observer.observe(document.body, {
    attributes: true,
    subtree: true,
    attributeFilter: ['inert']
  });
});
