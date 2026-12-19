<p align="center">
  <img src="docs/assets/header.gif" alt="Digital Clock" width="900">
</p>

<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-brightgreen">
</p>

# Digital Clock

A single-page digital clock in plain HTML, CSS and JavaScript. It shows hours, minutes, seconds and hundredths of a second, with the weekday, date, month and year underneath, on a purple gradient with two decorative shapes.

Live page: https://dusetrive.github.io/Digital-Clock/

![Screenshot of the clock](image.png)

*(The screenshot predates the label fix: the last field is now labelled "Hundredths".)*

## How it works

- `script.js` reads the browser's local time with `new Date()` every 10 ms and writes zero-padded values into the page.
- The last field is hundredths of a second (milliseconds divided by 10).
- Day and month names are in English, from fixed arrays in `script.js`.
- Everything runs in the browser. There are no dependencies, no build step and no network calls.

## Run it

1. Clone or download the repository.
2. Open `index.html` in a browser.

That is all; the clock starts straight away.

## Customise

- Colours, sizes and the background are in `style.css` (`.hero` gradient, `.box::before` square, `.box::after` circle).
- The labels under the digits are CSS `::after` content on `#hrs`, `#min`, `#sec` and `#mis`.
- The font is `Poppins` if you have it installed, otherwise the browser's sans-serif. No web font is loaded.
- The clock box is a fixed 900 px wide, so it suits desktop screens best; narrow screens will need extra CSS.

## Project layout

```
index.html        Page markup
style.css         Layout, colours, labels
script.js         Clock logic (gettime, run every 10 ms)
image.png         Screenshot used in this README
docs/assets/      README header GIF
```

## Licence

No licence file is included yet.
