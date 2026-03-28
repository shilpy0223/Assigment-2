# 🛍️ Product Explorer

A responsive, component-based web application built with React.js that fetches and displays products from a public REST API with real-time search, category filtering, and sort functionality.

> Built as part of **Frontend Developer Intern – Assignment 2: Interactive Data Explorer**

---

## 🔗 Links

- **Live Demo:** [your-deployment-link.vercel.app](#) ← *replace this*
- **GitHub Repo:** [github.com/your-username/product-explorer](#) ← *replace this*

---

## 📸 Preview

> *(Add a screenshot of your app here after deployment)*

---

## 🎯 Objective

To build a responsive, component-based single-page application that consumes data from an external public API and displays it in a clean, interactive UI.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js (Vite) | Frontend framework |
| JavaScript (ES6+) | Core language |
| CSS3 | Styling & animations |
| Fake Store API | Product data source |
| Vercel | Deployment |
| Git & GitHub | Version control |

---

## ✨ Features

- **Live Product Grid** — Fetches all products from [Fake Store API](https://fakestoreapi.com/products) on load
- **Real-time Search** — Filters products by name or category as you type
- **Category Filter Chips** — Filter by All, Men's, Women's, Electronics, Jewellery
- **Sort Options** — Sort by Default / Price Low–High / Price High–Low / Top Rated
- **Wishlist Toggle** — Add/remove products to wishlist with heart icon
- **Add to Cart** — Cart button with toast notification feedback
- **Skeleton Loading** — Animated placeholder cards while data loads
- **Error State** — Friendly error message with a retry button if API fails
- **Empty State** — "No results found" message for unmatched searches
- **Toast Notifications** — Slide-in feedback for user actions
- **INR + USD Pricing** — Shows both currencies (USD × 83)
- **Star Ratings** — Visual star display from API rating data
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 📁 Project Structure

```
product-explorer/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Toast.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Architecture Decisions

**Component Structure**
All UI is broken into small, reusable components — `Navbar`, `SearchBar`, `ProductCard`, and `Toast` — each with a single responsibility. This keeps the code clean and easy to maintain.

**State Management**
I used React's built-in `useState` and `useEffect` hooks for all state. There was no need for an external library like Redux for a project of this scale — keeping it simple was intentional.

**API Integration**
The Fetch API is used inside a `useEffect` to call the Fake Store API once on mount. Loading, error, and success states are all handled separately so the user always gets clear feedback.

**Filtering & Sorting**
All filtering and sorting happens on the client side using JavaScript's `.filter()` and `.sort()` — no extra API calls needed. This keeps interactions instant and smooth.

**Wishlist**
Wishlist state uses a `Set` inside `useState` for O(1) lookup when toggling items.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or above
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/product-explorer.git

# 2. Go into the project folder
cd product-explorer

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🌐 API Used

**Fake Store API** — [https://fakestoreapi.com](https://fakestoreapi.com)

- Free, public REST API
- No API key required
- Endpoint used: `GET /products` — returns 20 products with title, image, price, rating, and category

---

## 📱 Responsiveness

The layout uses CSS Grid with `auto-fill` and `minmax()` so the card grid automatically adapts to any screen size — from a 320px mobile to a 1400px desktop — without any JavaScript.

---

## 🙋 About Me

Hi! I'm a frontend development student currently learning React.js. This project was a great hands-on experience working with real APIs, component architecture, and responsive design. I focused on making the UI feel polished and the code readable and well-structured.

Feel free to explore the code or reach out!

- **GitHub:** [github.com/your-username](#)
- **LinkedIn:** [linkedin.com/in/your-profile](#)
- **Email:** your@email.com

---

## 📄 License

This project was built for internship evaluation purposes.