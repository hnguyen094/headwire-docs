// The page's theme, Tinted in one of the app's tints or Sketch (themes.css): the page's head picks it
// before the first paint (theme-pick.js) and marks it on the root as data-theme and data-tint; the
// switch in the header changes it, keeps the choice for the next visit under the app's ID and tells
// the drawing of a new family with a `themechange` event on window. A tint is only colour, so the
// drawing never hears of it. The page's head puts in each family's own stills (index.html).

const KEY = 'headwire-theme';
const root = document.documentElement;

/** The theme family the page shows now: 'tinted' or 'sketch'. */
export const currentTheme = () => (root.dataset.theme === 'sketch' ? 'sketch' : 'tinted');

/** The ID the app keeps for what the page shows now: 'sketch' or 'tinted.<tint>'. */
const currentID = () => (currentTheme() === 'sketch' ? 'sketch' : `tinted.${root.dataset.tint}`);

/** Shows `family` ('tinted' or 'sketch'), and `tint` with it if given, and keeps the choice. */
export function setTheme(family, tint = root.dataset.tint) {
    const was = currentTheme();
    root.dataset.theme = family;
    root.dataset.tint = tint;
    try {
        localStorage.setItem(KEY, currentID());
    } catch {}
    if (family !== was) dispatchEvent(new CustomEvent('themechange', { detail: family }));
}

/** The tint picker: a swatch for each of the app's tints, named for screen readers and on hover. */
function tintSwitch(tints) {
    const control = document.createElement('fieldset');
    control.className = 'tint-switch';
    control.innerHTML = '<legend>Tint</legend>' + tints.map((tint) => {
        const name = tint[0].toUpperCase() + tint.slice(1);
        return `<label title="${name}"><input type="radio" name="tint" value="${tint}"><span data-tint="${tint}">${name}</span></label>`;
    }).join('');
    return control;
}

/** Shows the switch in `header`, and the tints beside it, set to the theme the page shows. */
export function startThemeSwitch(header) {
    const control = header?.querySelector('.theme-switch');
    if (!control) return;
    const tints = tintSwitch(window.headwireTints);
    const picker = Object.assign(document.createElement('div'), { className: 'theme-picker' });
    control.replaceWith(picker);
    picker.append(control, tints);
    for (const input of control.querySelectorAll('input')) {
        input.checked = input.value === currentTheme();
        input.addEventListener('change', () => input.checked && setTheme(input.value));
    }
    for (const input of tints.querySelectorAll('input')) {
        input.checked = input.value === root.dataset.tint;
        input.addEventListener('change', () => input.checked && setTheme('tinted', input.value));
    }
    control.hidden = false;
}
