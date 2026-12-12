window.backToGames = function backToGames() {
  // Restore the lobby's scroll position without adding another history entry.
  const lobby = new URL('../../', location.href);
  const entry = new URL('index.html', lobby);
  if (history.length > 1 && (document.referrer === lobby.href || document.referrer === entry.href)) {
    history.back();
  } else {
    // Shared links and local files may have no referring page.
    location.replace(entry.href);
  }
};
