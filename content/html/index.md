---
title: HTML
description: Documentation for HTML.
author: Dan Jackson
order: 1
featured: true
tags:
  - introduction
  - setup
---

# HTML
An `HTML` document usually has the file extension of `.html`. Usually, a homepage is named `index.html`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Description of the web page or website.">
    <!-- Identifies the author (Optional) -->
    <meta name="author" content="Author or company name">
    <!-- Search engine crawler instructions, the index, follow is default (Optional) -->
    <meta name="robots" content="index, follow">
    <!-- Browser interface colour (Optional) -->
    <meta name="theme-color" content="#fff">
    <!-- Supported light and dark colour schemes (Optional) -->
    <meta name="color-scheme" content="light dark">

    <!-- Open Graph (OG) to control how website appears when shared on messaging and social media platforms -->
    <meta property="og:title" content="Webpage title">
    <meta property="og:description" content="Description of the web page.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://example.com/">
    <!-- A common recommended social preview image size is 1200 x 630 pixels. -->
    <meta property="og:image" content="https://example.com/assets/social.jpg">
    <meta property="og:image:alt" content="Description of the preview image">
    <meta property="og:site_name" content="Website name">
    <meta property="og:locale" content="en_GB">

    <!-- Twitter / X meta tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Webpage title">
    <meta name="twitter:description" content="Description of the web page.">
    <meta name="twitter:image" content="https://example.com/assets/social.jpg">

    <title>Webpage title</title>

    <!-- Canonical URL -->
    <link rel="canonical" href="https://example.com/">

    <!-- Favicons -->
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">

    <!-- CSS stylesheets -->
    <link rel="stylesheet" href="styles.css">
    <!-- JavaScript scripts -->
    <script src="script.js" defer></script>
</head>
<body>
    <header>
        <nav aria-label="Primary">
            <!-- Navigation links -->
        </nav>
    </header>

    <main id="main-content" tabindex="-1">
        <h1>My Webpage</h1>

        <!-- Page content -->
    </main>

    <footer>
        <p>Copyright &copy; 2026</p>
    </footer>
</body>
</html>
```

## Semantic Elements
`<article>` and `<aside>` are two examples of `Semantic elements` within `HTML`. They describe the purpose of the content inside them, rather than how it should look.

The `<article>` element is used when the content is self-contained and makes sense on its own, even if removed from the rest of the webpage. Examples include:

- **Blog post**
- **News article**
- **Forum posts**
- **Product cards**
- **User reviews**

```html
<article>
    <h2>Learning HTML</h2>
    <p>HTML is used to structure webpages.</p>
</article>
```

The `<aside>` tag is used when the content is indirectly related to the main content and provides supplementary information. Examples include:

- **Related articles**
- **Additional facts**
- **Supplementary sidebar content**
- **Advertisements**
- **Tips and recommendations**

```html
<aside>
    <h3>Did you know?</h3>
    <p>HTML stands for HyperText Markup Language.</p>
</aside>
```

The `<article>` could be inside a `<main>` element for content inside and then `<aside>` can be the sidebar containing related topics.

## Images
The `<img>` tag is used to render an image in a web page. The `img` tag usually needs the `alt` text to describe the image and it is usually recommended to have the `height` and `width` attributes to avoid `Content Layout Shift (CLS)`.

```html
<img src="image.jpg" height="100" width="200" alt="Example image description.">
```

## Links
A link is added to a web page using the `<a>` tag. 

```html
<!-- Open internal link -->
<a href="page.html">Open Page</a>
<!-- Open external link -->
<a href="https://google.co.uk">Google</a>
<!-- Open link in a new browser tab/window -->
<a href="https://google.co.uk" target="_blank" rel="noopener noreferrer">Google</a>
<!-- Open email link -->
<a href="mailto:email@email.com">Email</a>
```

## Web Components
A `Web Component` is a reusable, custom `HTML` element that encapsulates its own `HTML`, `CSS` and `JavaScript`. It works natively in modern browsers without requiring frameworks like `React`, `Angular` or `Vue`.

For example, a component is created as a custom `HTML` element. Custom element names must contain a hyphen.

```html
<hello-card name="Dan"></hello-card>
```

Next, create a file called `hello-card.js` to create the basic Web Component. This is a module.

```javascript
class HelloCard extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `<h2>Hello, ${this.getAttribute('name')}</h2>`;
    }
}

customElements.define('hello-card', HelloCard);
```

The `Web Component` can then be imported and used in the `HTML`.

```html
<head>
    <script type="module" src="./hello-card.js"></script>
</head>
<body>
    <hello-card name="Dan"></hello-card>
    <hello-card name="Peat"></hello-card>
</body>
```

The `Shadow DOM` allows styling to be applied to `Web Components`. This allows the styling to the isolated from the rest of the website and encapsulated within the component itself.

```javascript
class HelloCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                h2 {
                    color: red;
                }
            </style>

            <h2></h2>
        `;

        // Include a default value in case the name attribute is missing
        const name = this.getAttribute('name') || 'World';

        this.shadowRoot.querySelector('h2').textContent = `Hello, ${name}`;
    }
}

customElements.define('hello-card', HelloCard);
```