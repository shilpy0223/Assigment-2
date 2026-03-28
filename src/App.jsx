import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import ProductCard from './components/ProductCard'
import Toast from './components/Toast'

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: "Men's", value: "men's clothing" },
  { label: "Women's", value: "women's clothing" },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Jewellery', value: 'jewelery' },
]

const App = () => {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [sortVal, setSortVal] = useState('default')
  const [wishlist, setWishlist] = useState(new Set())
  const [toast, setToast] = useState({ show: false, msg: '' })

  const loadProducts = () => {
    setLoading(true)
    setError('')
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load products. Please try again.')
        setLoading(false)
      })
  }

  useEffect(() => { loadProducts() }, [])

  const showToast = (msg) => {
    setToast({ show: true, msg })
    setTimeout(() => setToast({ show: false, msg: '' }), 2400)
  }

  const toggleWishlist = (id, title) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(id)) { next.delete(id); showToast('Removed from wishlist') }
      else { next.add(id); showToast('Added to wishlist ❤️') }
      return next
    })
  }

  let filtered = [...products]
  if (activeFilter !== 'all') filtered = filtered.filter(p => p.category === activeFilter)
  if (search) filtered = filtered.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )
  if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price)
  else if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price)
  else if (sortVal === 'rating') filtered.sort((a, b) => b.rating.rate - a.rating.rate)

  const avgRating = filtered.length
    ? (filtered.reduce((a, p) => a + p.rating.rate, 0) / filtered.length).toFixed(1)
    : null

  return (
    <div className="app">
      <Navbar count={products.length} />

      <section className="hero">
        <div className="hero-eyebrow"><span className="hero-dot" />Live API — Fake Store</div>
        <h1>Discover Products<br />You'll Love</h1>
        <p>Browse our curated collection with real-time search & filters</p>
        <SearchBar search={search} setSearch={setSearch} />
      </section>

      <div className="filters-row">
        <div className="filter-chips">
          <span className="chip-label">Filter</span>
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              className={`chip ${activeFilter === cat.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.value)}
            >{cat.label}</button>
          ))}
        </div>
        <select className="sort-select" value={sortVal} onChange={e => setSortVal(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {!loading && !error && products.length > 0 && (
        <div className="stats-bar">
          <span className="stat">Showing <strong>{filtered.length}</strong> products</span>
          {avgRating && <span className="stat">Avg rating <strong>{avgRating} ★</strong></span>}
        </div>
      )}

      {loading && (
        <div className="loading-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
      )}

      {error && (
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <div className="error-title">Connection Failed</div>
          <div className="error-msg">{error}</div>
          <button className="retry-btn" onClick={loadProducts}>Try Again</button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">No products found</div>
          <div className="empty-msg">Try a different search or filter</div>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="product-grid">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              isFaved={wishlist.has(product.id)}
              onWishlist={toggleWishlist}
              onCart={(title) => showToast(`Added "${title.slice(0, 22)}..." to cart`)}
            />
          ))}
        </div>
      )}

      <Toast show={toast.show} msg={toast.msg} />
    </div>
  )
}

export default App