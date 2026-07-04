# UrbanBridge Logistics — Landing Page

A premium, highly-optimized, single-page landing website for UrbanBridge Logistics in Singapore. Built with HTML5 semantic elements, GSAP animations, Swiper Carousels, and compiled using **Tailwind CSS v4** for production performance.

---

## 🚀 Setup & Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then set up the developer dependencies:

```bash
# Install the Tailwind CLI compiler
npm install
```

---

## 🛠️ Compilation & Minification Commands

Instead of loading the heavy runtime CDN script, this site uses pre-compiled static CSS for instantaneous page load speeds.

Use these commands during development and deployment:

### 1. Build and Minify for Production (Default)
Compiles your custom Tailwind theme configs and classes into a minified, production-ready stylesheet:
```bash
npm run build
```
*(Alternatively: `npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --minify`)*

### 2. Start the CSS Development Watcher
Listens for changes to your classes in `index.html` or configs in `src/input.css` and updates the output CSS file automatically in the background:
```bash
npm run dev
# or
npm run watch
```
*(Alternatively: `npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch`)*

---

## 📁 File Structure

* **`index.html`** — The primary HTML landing page, featuring optimized schema configurations, SEO semantic tags, and links to build scripts.
* **`src/input.css`** — The source stylesheet containing the `@import "tailwindcss";` core imports and the `@theme` customization block for custom colors, fonts, and box shadows.
* **`dist/output.css`** — The compiled and minified CSS output served directly to users.
* **`assets/`** — Graphics, logos, and previews.
* **`vendor/`** — Local scripts and styles (GSAP, AOS, Swiper, Lucide Icons) loaded directly for offline stability and speed.
