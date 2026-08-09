# Neon Alley — Basic Informational Site

A small static site served by a hand-rolled Node.js HTTP server. No frameworks, no bundler, just `node:http` and `fs/promises` routing four pages and a stylesheet.

The site itself is a fictional retro roller rink and arcade, **Neon Alley**,
built out with a bold 80s inspired color palette and matching type.

## Features

- Custom Node.js server — no Express
- Routes for home, about, contact, and a themed 404 page
- Static asset serving (CSS) with correct `Content-Type` per file extension
- Proper HTTP status codes: `200` for known routes, `404` for unmatched
  routes, `405` for non-GET requests, `500` for genuine server errors
- Fully responsive layout, visible keyboard focus states, and
  `prefers-reduced-motion` support

## Project structure

```
basic-informational-site/
├── public/
│   ├── index.html        # Home
│   ├── about.html        # About
│   ├── contact-me.html   # Contact
│   ├── 404.html          # Not found
│   └── style.css         # Shared stylesheet
├── index.js              # Server entry point
├── package.json
└── README.md
```

## Getting started

**Requirements:** [Node.js](https://nodejs.org/)

```bash
# clone the repo
git clone https://github.com/BarreraClaudia/basic-informational-site.git
cd basic-informational-site

# run the server
npm run dev
```

The server starts on **http://localhost:3000**.

## Routes

| URL           | Serves                   |
| ------------- | ------------------------ |
| `/`           | `public/index.html`      |
| `/about`      | `public/about.html`      |
| `/contact-me` | `public/contact-me.html` |
| `/style.css`  | `public/style.css`       |
| anything else | `public/404.html`        |

Non-`GET` requests to any route return `405 Method Not Allowed`.

## Color palette

| Name           | Hex       |
| -------------- | --------- |
| Ink Black      | `#011627` |
| Strawberry Red | `#F71735` |
| Turquoise      | `#41EAD4` |
| Porcelain      | `#FDFFFC` |
| Amber Glow     | `#FF9F1C` |

## Fonts

[Bungee](https://fonts.google.com/specimen/Bungee) (display),
[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (body),
[Space Mono](https://fonts.google.com/specimen/Space+Mono) (labels), via Google Fonts
