# Frontend Mentor - Pod request access landing page solution

This is a solution to the [Pod request access landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/pod-request-access-landing-page-eyTmdkLSG). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements
- Receive an error message when the form is submitted if:
  - The `Email address` field is empty should show "Oops! Please add your email"
  - The email is not formatted correctly should show "Oops! Please check your email"

### Screenshot

![Desktop view of the Pod request access landing page at 1440 × 960](./screenshot.jpg)

### Links

- Challenge URL: [Pod request access landing page on Frontend Mentor](https://www.frontendmentor.io/challenges/pod-request-access-landing-page-eyTmdkLSG)
- Live Site URL: [jonghwascript.github.io/pod-request-access-landing-page](https://jonghwascript.github.io/pod-request-access-landing-page/)
- Repository: [github.com/jonghwascript/pod-request-access-landing-page](https://github.com/jonghwascript/pod-request-access-landing-page)

## My process

### Built with

- Semantic HTML5 markup (`header`, `main`, `picture`, `form` with a visually hidden `label`)
- CSS custom properties for colors, typography and spacing tokens
- Flexbox
- Mobile-first workflow with three breakpoints: mobile, tablet (`48em`) and desktop (`64em`)
- CSS logical properties (`margin-inline-start`, `padding-block-start`, …)
- BEM-style class names (`c-` for components, `u-` for utilities)
- Responsive images with `<picture>` and `<source media>`
- Vanilla JavaScript for form validation
- No frameworks or build tools

### What I learned

**1. `position: absolute` is placed against the containing block, not the parent.**
The background image first covered only the first screen, because no ancestor had a `position`, so it used the initial containing block (one viewport tall). Making `body` the containing block let the image and the dot pattern scroll with the content.

```css
body {
  position: relative;
}

.c-picture {
  position: absolute;
  inset: 0;
}
```

**2. Margin collapsing can move `body` itself.**
After `body` became the containing block, a gap appeared above the image. The header's top margin was escaping through `body`, so `body` started lower than the top of the page. Switching the header spacing from `margin` to `padding` fixed both the gap and an unexpected vertical scroll.

**3. `overflow: clip` vs `overflow: hidden`.**
The dot pattern needs to be cut on the right but stay visible below the image. With `overflow-x: hidden`, the other axis's `visible` silently becomes `auto`. `clip` only cuts and doesn't create a scroll container, so the other axis stays visible.

```css
.c-picture {
  overflow: visible;
  overflow-x: clip;
}
```

I also learned that `clip` on an element only cuts its children, not the element itself. So instead of pushing the image box off-screen and clipping `body`, I kept the frame inside the viewport and let only the image overflow inside it.

**4. A reset rule can quietly win.**
`img { max-width: 100%; }` from my reset capped the desktop image at its frame width, so `width: 960px` never applied. I first tried to "fix" the position, but the real cause was size. Checking the computed `width` in DevTools would have shown it right away.

```css
.c-picture__image {
  width: 960px;
  max-width: none;
}
```

**5. Reading the design's intent from Figma layers.**
Figma's **Fill** image mode is CSS `object-fit: cover`, not `object-fit: fill`. The desktop layout is a 1120px box centered in a 1440px frame, so I kept that relationship in one variable and placed the header, content and image from it.

```css
body {
  --content-start: max(44px, calc((100% - 1120px) / 2));
}

.c-main {
  margin-inline-start: var(--content-start);
}

.c-picture {
  left: calc(var(--content-start) + 384px);
}
```

**6. Visual order is not reading order.**
On tablet and desktop the form comes before the platform logos, so I used `order` on the banner. I checked that the HTML order still reads naturally and that keyboard focus order is not affected, because CSS only changes what you see.

**7. Accessible form errors.**
The error message is linked to the input with `aria-describedby`, announced with `aria-live`, and the invalid state is exposed with `aria-invalid`, which CSS also uses for the red outline.

```js
function showError(message) {
  errorMessage.textContent = message;
  emailInput.setAttribute("aria-invalid", "true");
}
```

```css
.c-form__email[aria-invalid="true"] {
  box-shadow: inset 0 0 0 2px var(--color-red);
}
```

### Continued development

- **Image crop on narrow desktops (1024–1200px):** the image frame gets narrower, so more of the right side is cut. I'd like to tune `object-position` for that range.
- **Email validation:** I rely on the browser's `type="email"` check, which accepts addresses without a dot in the domain (e.g. `john@mail`). A stricter check could be added.
- **CSS Grid for page layout:** I used `position: absolute` for the overlap between the content box and the image. I want to try the same overlap with Grid and compare.
- **Testing earlier at in-between widths:** most issues I found were between the design's three frame sizes.

### Useful resources

- [MDN – Containing block](https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block) - Explained why my absolutely positioned image only covered the first screen.
- [MDN – Mastering margin collapsing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing) - Helped me understand the gap above the image.
- [MDN – overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow) - The difference between `hidden` and `clip`, and how `body` overflow moves to the viewport.
- [MDN – object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) - For matching the design's image crop.
- [MDN – aria-invalid](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-invalid) and [aria-live](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live) - For the form error states.

### AI Collaboration

I used **Claude Code** (in VS Code) throughout this project.

- **As a mentor:** with the challenge's `AGENTS.md`, it mostly explained concepts and gave hints instead of answers. For example, it explained why `inset: 0` covered only the first screen, and why my `::after` on an `<img>` didn't show up. Then I made the changes myself.
- **Reading the design:** it read layer positions and colors from the Figma file and turned them into exact numbers I could compare against.
- **Implementation:** for some later parts I asked it to write the code directly, including the desktop image fix, the form hover/focus/error states with `index.js`, and reordering the CSS to match the HTML.
- **Verification:** it measured the page in Chrome at several widths, and compared the layout before and after the CSS reorder to confirm nothing changed.

What worked well: asking "why" before fixing, and checking numbers against the design instead of guessing. What didn't: a couple of suggestions were based on rounded Figma values and needed a visual check. My own side-by-side comparison caught a mismatch that the numbers alone missed.

## Author

- GitHub - [@jonghwascript](https://github.com/jonghwascript)
- Frontend Mentor - [@jonghwascript](https://www.frontendmentor.io/profile/jonghwascript)

## Acknowledgments

Thanks to [Frontend Mentor](https://www.frontendmentor.io) for the challenge and the design files.
