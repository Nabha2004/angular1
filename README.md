# AngularJS E-commerce Starter (Component + Service + Data File)

This is a minimal, professional-looking AngularJS (1.x) starter that:
- Uses a **component** (`productList`) with a **service** (`ProductService`)
- Reads product data from a separate **object file** (`product.data.js`) via **getters & setters**
- Disables the **Add to Cart** button when a product is out of stock
- Includes clean, responsive CSS with Google Fonts

## Project Structure
```
ecommerce-angularjs-starter/
├── index.html
├── app.js
├── product.data.js
├── product.service.js
├── product.component.js
├── product.component.html
├── styles.css
└── assets/
    └── placeholder.png
```

## How to Run (3 easy options)

### Option A) VS Code Live Server (no terminal needed)
1. Install **Visual Studio Code** and the extension **Live Server** (by Ritwick Dey).
2. Open this folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**.
4. Your browser opens (usually `http://127.0.0.1:5500`).

**Stop**: Click “Port: 5500” → **Stop Live Server** in the VS Code status bar (or close VS Code).

### Option B) Node.js + http-server
1. Install **Node.js (LTS)** from nodejs.org.
2. Open a terminal in this folder.
3. Run:
   ```bash
   npx http-server -p 8080
   ```
4. Open `http://localhost:8080` in your browser.

**Stop**: Go back to the terminal and press **Ctrl + C**.

### Option C) Python (already available on many systems)
1. Open a terminal in this folder.
2. Run:
   ```bash
   python -m http.server 8080
   # or on some systems: python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

**Stop**: Press **Ctrl + C** in the terminal.

---

## Where to Edit
- **Data**: `product.data.js` → change names, prices, and stock.
- **Getters/Setters**: `product.service.js` → functions like `getProducts`, `setStock`, `decrementStock`.
- **UI**: `product.component.html` and `styles.css` → markup & styles.
- **App**: `index.html` & `app.js` → bootstrapping and global imports.

## Notes
- Button is **disabled** when `stock <= 0`.
- Text badge shows **Only 2 left**, **Out of stock**, etc.
- Smooth hover effects, responsive grid, and accessible markup.

Happy building! 🎉
