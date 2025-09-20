import React from 'react';
import { categories } from '../data/movies';

export default function SearchBar({ value, onChange, selectedCategory, onSelectCategory }) {
  return (
    <div className="mb-5">
      <div className="search-container">
        <div className="input-group input-group-lg search-input-group">
          <span className="input-group-text search-icon">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search movies, series, actors..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {value && (
            <button
              className="btn btn-clear-search"
              onClick={() => onChange('')}
              type="button"
            >
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>
      </div>
      
      <div className="category-filters">
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          {['Toutes', ...categories].map((g, idx) => {
            const isAll = idx === 0;
            const isActive = (!selectedCategory && isAll) || selectedCategory === g;
            return (
              <button
                key={g}
                type="button"
                className={`btn btn-sm rounded-pill category-btn ${isActive ? 'active' : ''}`}
                aria-label={`Filter by ${g}`}
                aria-pressed={isActive}
                onClick={() => onSelectCategory(isAll ? null : g)}
              >
                <span className="btn-text">{g.toUpperCase()}</span>
                {isActive && <div className="btn-glow"></div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}


