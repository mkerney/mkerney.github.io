/**
 * Restores SPA routes when GitHub Pages serves 404.html with a ?p= query param.
 */
export function restoreSpaRoute(): void {
  const params = new URLSearchParams(window.location.search);
  const path = params.get('p');

  if (path) {
    window.history.replaceState(null, '', path);
  }
}
