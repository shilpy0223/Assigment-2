import React from 'react'

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="search-wrapper">
      <span className="search-icon">🔍</span>
      <input
        className="search-input"
        type="text"
        placeholder="Search by name or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button className="search-clear" onClick={() => setSearch('')}>✕</button>
      )}
    </div>
  )
}

export default SearchBar