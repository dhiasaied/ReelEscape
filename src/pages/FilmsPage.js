import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid';
import { movies } from '../data/movies';
import { useMyList } from '../context/MyListContext';

export default function FilmsPage() {
  const [sortBy, setSortBy] = useState('year');
  const [filterBy, setFilterBy] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingCategory, setLoadingCategory] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { ids, toggle } = useMyList();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Treat everything as films except categories used as series mock
  const allFilms = useMemo(() => movies.filter((m) => !['Drama', 'Comedy'].includes(m.category)), []);
  
  // Get unique categories for filtering
  const categories = useMemo(() => {
    const cats = [...new Set(allFilms.map(movie => movie.category))];
    return cats.sort();
  }, [allFilms]);

  // Filter and sort films
  const filteredAndSortedFilms = useMemo(() => {
    let filtered = allFilms;

    // Filter by category
    if (filterBy !== 'all') {
      filtered = filtered.filter(movie => movie.category === filterBy);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.cast.some(actor => actor.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort films
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'year':
          return b.year - a.year;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          return b.duration - a.duration;
        default:
          return 0;
      }
    });
  }, [allFilms, filterBy, searchTerm, sortBy]);

  const totalFilms = allFilms.length;
  const filteredCount = filteredAndSortedFilms.length;

  const handleViewFilms = (category) => {
    setLoadingCategory(category);
    // Simulate loading for 2 seconds
    setTimeout(() => {
      setFilterBy(category);
      setLoadingCategory(null);
    }, 2000);
  };

  return (
    <div className="container-fluid px-0">
      {/* Enhanced Hero Section */}
      <div className="films-hero-section position-relative">
        {/* Animated Background Elements */}
        <div className="films-bg-elements">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>

        {/* Glassmorphism Overlay */}
        <div className="films-glass-overlay"></div>

        <div className="container py-5">
          <div className="row align-items-center min-vh-100">
            <div className="col-12 col-lg-8">
              <div 
                className={`films-header ${isLoaded ? 'films-header-loaded' : ''}`}
                style={{ animationDelay: '0.2s' }}
              >
                <div className="d-flex align-items-center mb-4">
                  <div className="films-icon-wrapper">
                    <i className="bi bi-film"></i>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="films-title-section">
                    <h1 className="films-main-title">
                      <span className="title-text">Films</span>
                      <span className="title-accent">Collection</span>
                    </h1>
                    <p className="films-subtitle">Blockbusters, indies, and timeless classics</p>
                  </div>
                </div>
                
                {/* Enhanced Statistics */}
                <div className="row g-4 mb-4">
                  <div className="col-6 col-md-3">
                    <div 
                      className="stats-card"
                      style={{ animationDelay: '0.4s' }}
                    >
                      <div className="card-pattern"></div>
                      <div className="card-glow" style={{ '--glow-color': '#6ea8fe' }}></div>
                      <div className="stats-content">
                        <div className="stats-icon">
                          <i className="bi bi-film"></i>
                        </div>
                        <div className="stats-number">{totalFilms}</div>
                        <div className="stats-label">Total Films</div>
                        <div className="stats-trend">
                          <i className="bi bi-arrow-up text-success"></i>
                          <span>+3 this month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div 
                      className="stats-card"
                      style={{ animationDelay: '0.6s' }}
                    >
                      <div className="card-pattern"></div>
                      <div className="card-glow" style={{ '--glow-color': '#4ecdc4' }}></div>
                      <div className="stats-content">
                        <div className="stats-icon">
                          <i className="bi bi-eye"></i>
                        </div>
                        <div className="stats-number">{filteredCount}</div>
                        <div className="stats-label">Showing</div>
                        <div className="stats-trend">
                          <i className="bi bi-check-circle text-success"></i>
                          <span>All active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div 
                      className="stats-card"
                      style={{ animationDelay: '0.8s' }}
                    >
                      <div className="card-pattern"></div>
                      <div className="card-glow" style={{ '--glow-color': '#45b7d1' }}></div>
                      <div className="stats-content">
                        <div className="stats-icon">
                          <i className="bi bi-tags"></i>
                        </div>
                        <div className="stats-number">{categories.length}</div>
                        <div className="stats-label">Categories</div>
                        <div className="stats-trend">
                          <i className="bi bi-plus-circle text-info"></i>
                          <span>Diverse</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div 
                      className="stats-card"
                      style={{ animationDelay: '1s' }}
                    >
                      <div className="card-pattern"></div>
                      <div className="card-glow" style={{ '--glow-color': '#96ceb4' }}></div>
                      <div className="stats-content">
                        <div className="stats-icon">
                          <i className="bi bi-star-fill"></i>
                        </div>
                        <div className="stats-number">
                          {Math.round(allFilms.reduce((acc, movie) => acc + movie.rating, 0) / totalFilms * 10) / 10}
                        </div>
                        <div className="stats-label">Avg Rating</div>
                        <div className="stats-trend">
                          <i className="bi bi-star-fill text-warning"></i>
                          <span>Excellent</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-lg-4 text-lg-end">
              {/* Actions removed */}
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="films-bottom-fade"></div>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        {/* Enhanced Search and Filter Controls */}
        <div className="control-bar-section">
          <div className="control-bar-container">
            <div className="control-bar-content">
              {/* Enhanced Search Bar */}
              <div className="control-search-container">
                <div className="control-search-wrapper">
                  <div className="control-search-icon">
                    <i className="bi bi-search"></i>
                  </div>
                  <input
                    type="text"
                    className="control-search-input"
                    placeholder="Search films, directors, actors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      className="control-search-clear"
                      onClick={() => setSearchTerm('')}
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  )}
                  <div className="control-search-focus-ring"></div>
                </div>
              </div>

              {/* Enhanced Category Filter */}
              <div className="control-filter-container">
                <div className="control-filter-wrapper">
                  <div className="control-filter-icon">
                    <i className="bi bi-funnel"></i>
                  </div>
                  <select 
                    className="control-filter-select"
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value)}
                  >
                    <option value="all">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <div className="control-filter-arrow">
                    <i className="bi bi-chevron-down"></i>
                  </div>
                  <div className="control-filter-focus-ring"></div>
                </div>
              </div>

              {/* Enhanced Sort By */}
              <div className="control-sort-container">
                <div className="control-sort-wrapper">
                  <div className="control-sort-icon">
                    <i className="bi bi-sort-down"></i>
                  </div>
                  <select 
                    className="control-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="year">Newest First</option>
                    <option value="title">Title A-Z</option>
                    <option value="rating">Highest Rated</option>
                    <option value="duration">Longest First</option>
                  </select>
                  <div className="control-sort-arrow">
                    <i className="bi bi-chevron-down"></i>
                  </div>
                  <div className="control-sort-focus-ring"></div>
                </div>
              </div>

              {/* Enhanced View Mode Toggle */}
              <div className="control-view-container">
                <div className="control-view-toggle">
                  <button
                    type="button"
                    className={`control-view-btn ${viewMode === 'grid' ? 'control-view-btn-active' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <div className="control-view-btn-content">
                      <i className="bi bi-grid-3x3-gap"></i>
                    </div>
                    <div className="control-view-btn-glow"></div>
                  </button>
                  <button
                    type="button"
                    className={`control-view-btn ${viewMode === 'list' ? 'control-view-btn-active' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    <div className="control-view-btn-content">
                      <i className="bi bi-list"></i>
                    </div>
                    <div className="control-view-btn-glow"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="fw-bold mb-0">
                <i className="bi bi-collection-play me-2 text-primary"></i>
                {filteredCount} Film{filteredCount !== 1 ? 's' : ''} Found
              </h4>
              {searchTerm && (
                <button 
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSearchTerm('')}
                >
                  <i className="bi bi-x me-1"></i>Clear Search
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Films Grid */}
        {filteredAndSortedFilms.length === 0 ? (
          <div className="text-center py-5">
            <div className="card border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
              <div className="card-body p-5">
                <div className="display-1 text-muted mb-4">
                  <i className="bi bi-search"></i>
                </div>
                <h4 className="fw-bold mb-3">No Films Found</h4>
                <p className="text-muted mb-4">
                  {searchTerm 
                    ? `No films match "${searchTerm}". Try a different search term.`
                    : `No films found in the "${filterBy}" category.`
                  }
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <button 
                    className="btn btn-outline-primary"
                    onClick={() => {
                      setSearchTerm('');
                      setFilterBy('all');
                    }}
                  >
                    <i className="bi bi-arrow-clockwise me-2"></i>Reset Filters
                  </button>
                  <Link to="/" className="btn btn-primary">
                    <i className="bi bi-house me-2"></i>Browse All
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          viewMode === 'grid' ? (
            <MovieGrid movies={filteredAndSortedFilms} />
          ) : (
            <div className="row">
              {filteredAndSortedFilms.map((film) => (
                <div key={film.id} className="col-12 mb-3">
                  <div className="card border-0 shadow-sm">
                    <div className="row g-0">
                      <div className="col-md-2">
                        <img
                          src={film.poster}
                          className="img-fluid rounded-start h-100"
                          alt={film.title}
                          style={{objectFit: 'cover', aspectRatio: '2/3'}}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/logo192.png';
                            e.currentTarget.style.objectFit = 'contain';
                            e.currentTarget.style.background = 'rgba(255,255,255,.06)';
                          }}
                        />
                      </div>
                      <div className="col-md-10">
                        <div className="card-body d-flex flex-column h-100">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h5 className="card-title mb-0">
                              <Link to={`/movie/${film.id}`} className="text-decoration-none text-white">
                                {film.title}
                              </Link>
                            </h5>
                            <div className="d-flex gap-2">
                              <span className="badge bg-warning text-dark">
                                <i className="bi bi-star-fill me-1"></i>{film.rating}
                              </span>
                              <span className="badge bg-primary">{film.year}</span>
                            </div>
                          </div>
                          <div className="d-flex flex-wrap gap-2 mb-2">
                            <span className="badge bg-secondary">{film.category}</span>
                            <span className="badge bg-info">
                              <i className="bi bi-clock me-1"></i>{film.duration} min
                            </span>
                            {film.isNew && <span className="badge bg-danger">New</span>}
                            {film.isTop10 && <span className="badge bg-warning text-dark">Top 10</span>}
                          </div>
                          <p className="card-text text-muted flex-grow-1">{film.synopsis}</p>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="text-muted small">
                              <i className="bi bi-camera-reels me-1"></i>{film.director}
                            </div>
                            <div className="d-flex gap-2">
                              <button
                                type="button"
                                className={`btn btn-sm ${ids.includes(film.id) ? 'btn-success' : 'btn-outline-primary'}`}
                                onClick={() => toggle(film.id)}
                              >
                                <i className={`bi ${ids.includes(film.id) ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
                                {ids.includes(film.id) ? 'In List' : 'Add to List'}
                              </button>
                              <Link to={`/movie/${film.id}`} className="btn btn-outline-primary btn-sm">
                                <i className="bi bi-eye me-1"></i>View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Enhanced Featured Categories */}
        <div className="featured-categories-section mt-5">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="featured-header text-center mb-5">
                  <div className="section-badge mb-3">
                    <span className="badge-text">Featured</span>
                  </div>
                  <h2 className="featured-title mb-4">
                    <span className="title-main">Categories</span>
                    <span className="title-accent">Collection</span>
                  </h2>
                  <div className="title-underline"></div>
                  <p className="featured-subtitle">
                    Explore our diverse collection of film categories
                  </p>
                </div>
                
                <div className="row g-4">
                  {categories.slice(0, 4).map((category, index) => {
                    const categoryFilms = allFilms.filter(movie => movie.category === category);
                    const avgRating = Math.round(categoryFilms.reduce((acc, movie) => acc + movie.rating, 0) / categoryFilms.length * 10) / 10;
                    const latestYear = Math.max(...categoryFilms.map(movie => movie.year));
                    
                    return (
                      <div 
                        key={category} 
                        className="col-12 col-md-6 col-lg-3"
                        style={{
                          animationDelay: `${index * 0.2}s`,
                          opacity: isLoaded ? 1 : 0,
                          transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                          transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                        }}
                      >
                        <div className="category-card h-100 position-relative">
                          {/* Card Background Pattern */}
                          <div className="card-pattern"></div>
                          
                          {/* Card Glow Effect */}
                          <div className="card-glow" style={{ '--glow-color': '#6ea8fe' }}></div>
                          
                          {/* Card Content */}
                          <div className="category-content">
                            <div className="category-header">
                              <div className="category-icon-wrapper">
                                <i className="bi bi-film"></i>
                                <div className="icon-glow"></div>
                              </div>
                              <div className="category-number">{String(index + 1).padStart(2, '0')}</div>
                            </div>
                            
                            <h3 className="category-title">{category}</h3>
                            <p className="category-count">{categoryFilms.length} films</p>
                            
                            <div className="category-stats">
                              <div className="stat-item">
                                <i className="bi bi-star-fill"></i>
                                <span>{avgRating}/10</span>
                              </div>
                              <div className="stat-item">
                                <i className="bi bi-calendar3"></i>
                                <span>{latestYear}</span>
                              </div>
                            </div>
                            
                            {/* Category Action Button */}
                            <div className="category-action">
                              <button
                                className="btn-category-view"
                                onClick={() => handleViewFilms(category)}
                                disabled={loadingCategory === category}
                              >
                                {loadingCategory === category ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    <span>Loading...</span>
                                  </>
                                ) : (
                                  <>
                                    <span>View Films</span>
                                    <i className="bi bi-arrow-right"></i>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Card Hover Overlay */}
                          <div className="card-hover-overlay"></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {loadingCategory && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
             style={{backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999}}>
          <div className="text-center text-white">
            <div className="spinner-border text-primary mb-3" role="status" style={{width: '3rem', height: '3rem'}}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h4 className="mb-2">Download for Viewed Films</h4>
            <p className="text-muted">Loading {loadingCategory} films...</p>
          </div>
        </div>
      )}
    </div>
  );
}


