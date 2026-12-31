/* [YTM-FULLSCREEN-QUEUE-PATCH-START] */
(() => {
  const cleanInert = () => {
    document
      .querySelectorAll('ytmusic-player-page [inert], ytmusic-player-page#side-panel[inert]')
      .forEach((el) => el.removeAttribute('inert'));

    let cur = document.querySelector('ytmusic-player-page #side-panel');
    while (cur && cur !== document.body) {
      if (cur.hasAttribute('inert')) cur.removeAttribute('inert');
      cur = cur.parentElement;
    }
  };

  const ensureStyle = () => {
    const id = 'ytm-fs-queue-patch-style';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel {
        display: flex !important;
        flex-direction: column !important;
        height: calc(100vh - 180px) !important;
        max-height: calc(100vh - 180px) !important;
        overflow: hidden !important;
        pointer-events: auto !important;
      }
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel tp-yt-paper-tabs,
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel #tabs {
        flex: 0 0 auto !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto !important;
      }
      ytmusic-app-layout[player-ui-state="FULLSCREEN"] #side-panel ytmusic-player-queue {
        flex: 1 1 auto !important;
        min-height: 200px !important;
        max-height: 100% !important;
        overflow-y: auto !important;
        pointer-events: auto !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  };

  const start = () => {
    cleanInert();
    ensureStyle();
    const observer = new MutationObserver(cleanInert);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['inert'],
    });
  };

  if (document.body) start();
  else window.addEventListener('DOMContentLoaded', start, { once: true });
})();
/* [YTM-FULLSCREEN-QUEUE-PATCH-END] */

