---
title: CSS
description: Documentation for CSS.
author: Dan Jackson
order: 1
featured: true
tags:
  - introduction
  - setup
---

# CSS
`CSS (Cascading Style Sheets)` stylesheet files usually have the file extension of `.css` and are used to style `HTML` pages. Stylesheets are usually added within the `<head>` section of a `HTML` document.

```html
<link rel="stylesheet" href="style.css">
```

## Universal Selector
To select all elements within a document, the `Universal Selector (*)` is used. Pseudo classes can be used also to target `::before` and `::after` properties.

```css
*, *::before, *::after {
    /* Style for margin and padding is applied to all elements. */
    margin: 0;
    padding: 0;
}
```