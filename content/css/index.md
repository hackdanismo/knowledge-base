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

## Links
`HTML` links can be styled in `CSS` using the `a` `selector` and `pseudo-classes` to control their appearance in different states.

```css
a {
    /* Default styling applied to all links. */
}

a:visited {}
a:hover {}
a:active {}
a:focus-visible {}
```

Links in `HTML`:

```html
<a href="#">Link example</a>
```

- **a**: styles all anchor elements, including visited links and anchors without an `href`.
- **a:link**: only unvisited links with an `href` are styled.
- **a:visited**: previously visited links.
- **a:hover**: anchor elements being hovered over.
- **a:active**: anchor elements being activated.
- **a:focus-visible**: CSS pseudo-class that styles a link when it receives focus and the browser determines that a visible focus indicator is needed. Typically this is when navigating using the keyboard's Tab key.

Keep link `pseudo-classes` in `LVHA` order (`:link`, `:visited`, `:hover`, `:active`) to avoid conflicting styles.

## Properties
`CSS Properties`, also called `CSS Variables`, are a way to store values that can be reused through a `CSS` stylesheet. To allow a CSS property to be global, nest the property inside the `CSS pseudo-class`.

```css
:root {
    --property-name: value;

    /* Example: hex code for color stored in a CSS property. */
    --background-color: #333;
}
```

The `CSS property` can then be used with the `var` keyword. A fallback value can also be used should no `CSS property` value be provided.

```css
.selector {
    property: var(--property-name);
    property: var(--property-name, fallback-value);

    /* Example: setting the background color using CSS property with a fallback value. */
    background-color: var(--background-color, #eee);
}
```