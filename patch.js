/* To be pasted at the bottom of file Appdata\Local\Programs\youtube-music\resources\app.asar\dist\renderer\*.js every update */
/* Use 7-Zip asar extension to open archive (app.asar) and edit, otherwise it wont work */
window.addEventListener('DOMContentLoaded', () => {
  const styleId = 'ytm-fs-tabs-only';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel tp-yt-paper-tabs,
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel #tabs {
        opacity: 1 !important;
        visibility: visible !important;
        display: flex !important;
        pointer-events: auto !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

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
