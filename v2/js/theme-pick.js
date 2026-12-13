// The page's theme, picked in the page's head before the first paint so the page never changes under
// the reader. Every page loads this file as a plain script, ahead of its styles. The themes are the
// app's (src/Packages/HeadwireDesign/decisions/theming.md), kept under the app's IDs: `sketch`, and
// `tinted.<tint>` for each tint. ?theme= for the renders and tests, else the reader's last choice
// (js/theme.js keeps it), else Tinted in Teal; any other ID, such as a kept `standard` or `lagoon`
// from before the site matched the app, reads as Teal. The root's data-theme says the family,
// which the drawing and the stills follow, and data-tint the tint, which themes.css colours.
(() => {
    const tints = ['teal', 'sky', 'cobalt', 'iris', 'orchid', 'clay', 'moss', 'pencil'];
    let id = new URLSearchParams(location.search).get('theme');
    try { id ??= localStorage.getItem('headwire-theme'); } catch {}
    const root = document.documentElement;
    root.dataset.theme = id === 'sketch' ? 'sketch' : 'tinted';
    root.dataset.tint = tints.find((tint) => id === `tinted.${tint}`) ?? 'teal';
    window.headwireTints = tints;
})();
