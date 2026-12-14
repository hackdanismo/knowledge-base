---
title: GreenSock
description: Documentation for the GreenSock Animation Platform.
author: Dan Jackson
order: 1
featured: true
tags:
  - introduction
  - setup
---

# Greensock
`Greensock (GSAP - GreensSock Animation Platform)` is a `JavaScript` animation library that assist the creation of smooth, professional animations for websites. It is particularly useful for animated text, scrolling effects, page transitions and interactive elements.

## Install
If the website is built using `HTML`, add `GSAP` using a `CDN`. If using `React`, `Vue`, or another `JavaScript` framework, install `GSAP` using `npm`.

```bash
# Install GSAP using npm when working with frameworks/libraries
$ npm install gsap
```

Then import into the main `JavaScript` file:

```javascript
import gsap from "gsap";
```

For standard `HTML` websites, add the `CDN` link before the closing `</body>` tag.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
```

## Example Animation
Add an `HTML` element:

```html
<div class="box"></div>
```

Style the element using `CSS`:

```css
.box {
    width: 80px;
    height: 80px;
    background: #88ce02;
    border-radius: 12px;
}
```

Animate the element using `JavaScript` and `GSAP` uses the properties to know what to animate:

```javascript
gsap.to(".box", {
    x: 200,                 // Moves right by 200 pixels
    rotation: 360,          // Rotates a full circle
    duration: 2,            // Take 2 seconds
    ease: "power2.inOut"
});
```