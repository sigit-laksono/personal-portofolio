# Personal Portfolio

Static portfolio website for Muhammad Sigit Laksono, built with HTML, CSS, and vanilla JavaScript for GitHub Pages.

![Portfolio Screenshot](ScreenShot/Screenshot-1.png)

Live site: [sigitlaksono.my.id](https://sigitlaksono.my.id)

## Quick Start

```bash
git clone <repository-url>
python3 -m http.server 8000
```

## Structure

```text
portfolio/
├── index.html
├── DESIGN.md
├── css/
│   └── custom-styles.css
├── js/
│   └── main.js
├── img/
└── scripts/
    └── generate-responsive-images.js
```

## Stack

- HTML5, CSS3, Vanilla JavaScript
- Bootstrap 5 (CDN)
- Lucide Icons (CDN, pinned `1.83.0`)

## Features

- Responsive sidebar navigation with mobile drawer and keyboard focus trap
- Category filters for Skills and Projects with screen-reader status updates
- Responsive WebP/JPG profile assets

## Customization

Edit color tokens in `css/custom-styles.css`:

```css
:root {
    --primary-orange: #c2410c;
    --primary-orange-hover: #9a3412;
}
```

Edit portfolio content in `index.html`.
