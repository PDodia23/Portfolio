# Theme toggle

The light and dark mode switch from my portfolio, [dodia.co.uk](https://www.dodia.co.uk), pulled out as a small, standalone component. I designed it in Figma and built it by hand in HTML, CSS and JavaScript, with no libraries.

**Try it:** open `index.html` in a browser, or see it live on any page of [dodia.co.uk](https://www.dodia.co.uk) (bottom right on desktop, in the menu bar on phones).

## What it does

- Switches the whole site between dark (default) and light by setting `data-theme="light"` on `<html>`. Every colour is a CSS custom property, so one attribute re-themes everything.
- Remembers the choice in `localStorage` and applies it in `<head>` before the first paint, so there is no flash of the wrong theme on reload.
- Still works if storage is blocked (private browsing, strict privacy settings): it just doesn't remember.

## Accessibility decisions

| Decision | Why | WCAG 2.2 |
| --- | --- | --- |
| A real `<button type="button">` | Keyboard and screen reader support for free: Tab to reach, Enter or Space to press | 2.1.1 Keyboard, 4.1.2 Name, Role, Value |
| The accessible name says the action (“Switch to light mode”) and updates after each press | An icon-only button needs a name; describing the next action is clearer than “Theme toggle” | 4.1.2, 2.5.3 Label in Name |
| Icons have `aria-hidden="true"` | The SVGs are decoration; the label already says what the button does | 1.1.1 Non-text Content |
| 48 × 48 px target | Easy to hit on a phone and for people with limited dexterity | 2.5.8 Target Size (Minimum) |
| `:focus-visible` outline with a 3 px offset | Keyboard users can always see where they are, without a ring on every mouse click | 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured |
| Colour fade only when `prefers-reduced-motion: no-preference` | People who ask for less motion get an instant switch | 2.3.3 Animation from Interactions |
| Text colours checked in both themes | Body and muted text pass 4.5:1 on their backgrounds | 1.4.3 Contrast (Minimum) |

## Files

- `index.html`: demo page
- `theme-toggle.css`: tokens for both themes and the button styles
- `theme-toggle.js`: the behaviour (about 20 lines)

## Use it on Squarespace

1. Paste the one-line script from the demo's `<head>` into **Settings → Advanced → Code Injection → Header**.
2. Paste the CSS into the same Header injection inside `<style>…</style>`.
3. Paste the `<button>` and the script into **Code Injection → Footer**.
