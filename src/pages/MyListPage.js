import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieGrid from '../components/MovieGrid';
import { useMyList } from '../context/MyListContext';

export default function MyListPage() {
  const { items, remove: removeFromList, ids, toggle } = useMyList();
  const [sortBy, setSortBy] = useState('dateAdded');
  const [filterBy, setFilterBy] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingAction, setLoadingAction] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Calculate statistics
  const totalItems = items.length;
  const moviesCount = items.filter(item => item.type === 'movie').length;
  const seriesCount = items.filter(item => item.type === 'series').length;
  const recentlyAdded = items.filter(item => {
    const addedDate = new Date(item.dateAdded || Date.now());
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return addedDate > weekAgo;
  }).length;

  // Get unique categories for filtering
  const categories = useMemo(() => {
    const cats = [...new Set(items.map(item => item.category))];
    return cats.sort();
  }, [items]);

  // Sort and filter items
  const sortedAndFilteredItems = useMemo(() => {
    let filtered = items;

    // Filter by category/type
    if (filterBy === 'movies') {
      filtered = filtered.filter(item => item.type === 'movie');
    } else if (filterBy === 'series') {
      filtered = filtered.filter(item => item.type === 'series');
    } else if (filterBy === 'recent') {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(item => {
        const addedDate = new Date(item.dateAdded || Date.now());
        return addedDate > weekAgo;
      });
    } else if (filterBy !== 'all') {
      filtered = filtered.filter(item => item.category === filterBy);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.cast.some(actor => actor.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort items
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'year':
          return (b.year || 0) - (a.year || 0);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'dateAdded':
        default:
          return new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0);
      }
    });
  }, [items, filterBy, searchTerm, sortBy]);

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your entire list? This action cannot be undone.')) {
      items.forEach(item => removeFromList(item.id));
    }
  };

  const handleShareList = () => {
    setLoadingAction('share');
    // Simulate sharing functionality
    setTimeout(() => {
      if (navigator.share) {
        navigator.share({
          title: 'My Movie List',
          text: `Check out my collection of ${totalItems} movies and series!`,
          url: window.location.href
        }).catch(console.error);
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('List URL copied to clipboard!');
      }
      setLoadingAction(null);
    }, 1000);
  };

  const handleExportList = () => {
    setLoadingAction('export');
    // Generate PDF export
    setTimeout(() => {
      // Create a new window for PDF generation
      const printWindow = window.open('', '_blank');
      
      const movies = items.filter(item => item.type === 'movie');
      const series = items.filter(item => item.type === 'series');
      
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>My Movie List</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 20px;
              color: #333;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #007bff;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .header h1 {
              color: #007bff;
              margin: 0;
            }
            .stats {
              display: flex;
              justify-content: space-around;
              margin: 20px 0;
              padding: 15px;
              background-color: #f8f9fa;
              border-radius: 8px;
            }
            .stat-item {
              text-align: center;
            }
            .stat-number {
              font-size: 24px;
              font-weight: bold;
              color: #007bff;
            }
            .section {
              margin: 30px 0;
            }
            .section h2 {
              color: #007bff;
              border-bottom: 1px solid #dee2e6;
              padding-bottom: 10px;
            }
            .item {
              display: flex;
              margin: 15px 0;
              padding: 15px;
              border: 1px solid #dee2e6;
              border-radius: 8px;
              background-color: #fff;
            }
            .item-info {
              flex: 1;
            }
            .item-title {
              font-size: 18px;
              font-weight: bold;
              color: #333;
              margin-bottom: 5px;
            }
            .item-details {
              color: #666;
              font-size: 14px;
              margin: 5px 0;
            }
            .item-synopsis {
              color: #555;
              font-size: 13px;
              margin-top: 10px;
              font-style: italic;
            }
            .badges {
              margin: 10px 0;
            }
            .badge {
              display: inline-block;
              padding: 4px 8px;
              margin: 2px;
              background-color: #007bff;
              color: white;
              border-radius: 4px;
              font-size: 12px;
            }
            .badge-warning {
              background-color: #ffc107;
              color: #000;
            }
            .badge-danger {
              background-color: #dc3545;
            }
            .badge-info {
              background-color: #17a2b8;
            }
            .badge-secondary {
              background-color: #6c757d;
            }
            .footer {
              text-align: center;
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #dee2e6;
              color: #666;
              font-size: 12px;
            }
            @media print {
              body { margin: 0; }
              .item { break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>My Movie List</h1>
            <p>Personal Collection Export</p>
          </div>
          
          <div class="stats">
            <div class="stat-item">
              <div class="stat-number">${totalItems}</div>
              <div>Total Items</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${moviesCount}</div>
              <div>Movies</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${seriesCount}</div>
              <div>Series</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${recentlyAdded}</div>
              <div>Added This Week</div>
            </div>
          </div>
          
          ${movies.length > 0 ? `
          <div class="section">
            <h2>Movies (${movies.length})</h2>
            ${movies.map(movie => `
              <div class="item">
                <div class="item-info">
                  <div class="item-title">${movie.title}</div>
                  <div class="item-details">
                    <strong>Director:</strong> ${movie.director} | 
                    <strong>Year:</strong> ${movie.year} | 
                    <strong>Duration:</strong> ${movie.duration} min
                  </div>
                  <div class="badges">
                    <span class="badge badge-warning">⭐ ${movie.rating}/10</span>
                    <span class="badge badge-secondary">${movie.category}</span>
                    ${movie.isNew ? '<span class="badge badge-danger">New</span>' : ''}
                    ${movie.isTop10 ? '<span class="badge badge-warning">Top 10</span>' : ''}
                  </div>
                  <div class="item-synopsis">${movie.synopsis}</div>
                </div>
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          ${series.length > 0 ? `
          <div class="section">
            <h2>Series (${series.length})</h2>
            ${series.map(series => `
              <div class="item">
                <div class="item-info">
                  <div class="item-title">${series.title}</div>
                  <div class="item-details">
                    <strong>Director:</strong> ${series.director} | 
                    <strong>Year:</strong> ${series.year} | 
                    <strong>Duration:</strong> ${series.duration} min
                  </div>
                  <div class="badges">
                    <span class="badge badge-warning">⭐ ${series.rating}/10</span>
                    <span class="badge badge-secondary">${series.category}</span>
                    ${series.isNew ? '<span class="badge badge-danger">New</span>' : ''}
                    ${series.isTop10 ? '<span class="badge badge-warning">Top 10</span>' : ''}
                  </div>
                  <div class="item-synopsis">${series.synopsis}</div>
                </div>
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          <div class="footer">
            <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
            <p>Total Items: ${totalItems} | Movies: ${moviesCount} | Series: ${seriesCount}</p>
          </div>
        </body>
        </html>
      `;
      
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      
      // Wait for content to load, then trigger print
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
      
      setLoadingAction(null);
    }, 1500);
  };

  return (
    <div className="container-fluid px-0">
      {/* Enhanced Hero Section */}
      <div className="mylist-hero-section position-relative">
        {/* Animated Background Elements */}
        <div className="mylist-bg-elements">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>

        {/* Glassmorphism Overlay */}
        <div className="mylist-glass-overlay"></div>

        <div className="container py-5">
          <div className="row align-items-center min-vh-100">
            <div className="col-12 col-lg-8">
              <div 
                className={`mylist-header ${isLoaded ? 'mylist-header-loaded' : ''}`}
                style={{ animationDelay: '0.2s' }}
              >
                <div className="d-flex align-items-center mb-4">
                  <div className="mylist-icon-wrapper">
                    <i className="bi bi-heart-fill"></i>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="mylist-title-section">
                    <h1 className="mylist-main-title">
                      <span className="title-text">My List</span>
                      <span className="title-accent">Personal</span>
                    </h1>
                    <p className="mylist-subtitle">Your personal collection of favorite movies and series</p>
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
                          <i className="bi bi-collection-play"></i>
                        </div>
                        <div className="stats-number">{totalItems}</div>
                        <div className="stats-label">Total Items</div>
                        <div className="stats-trend">
                          <i className="bi bi-arrow-up text-success"></i>
                          <span>+2 this week</span>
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
                          <i className="bi bi-film"></i>
                        </div>
                        <div className="stats-number">{moviesCount}</div>
                        <div className="stats-label">Movies</div>
                        <div className="stats-trend">
                          <i className="bi bi-check-circle text-success"></i>
                          <span>Saved</span>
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
                          <i className="bi bi-tv"></i>
                        </div>
                        <div className="stats-number">{seriesCount}</div>
                        <div className="stats-label">Series</div>
                        <div className="stats-trend">
                          <i className="bi bi-plus-circle text-info"></i>
                          <span>Added</span>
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
                          <i className="bi bi-clock"></i>
                        </div>
                        <div className="stats-number">{recentlyAdded}</div>
                        <div className="stats-label">This Week</div>
                        <div className="stats-trend">
                          <i className="bi bi-star-fill text-warning"></i>
                          <span>Recent</span>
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
        <div className="mylist-bottom-fade"></div>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        {totalItems === 0 ? (
          /* Amazing Empty State Design */
          <div className="empty-state-container">
            <div className="empty-state-wrapper">
              {/* Background Pattern */}
              <div className="empty-state-bg-pattern"></div>
              
              {/* Main Content Card */}
              <div className="empty-state-card">
                <div className="empty-state-content">
                  {/* Animated Icon Container */}
                  <div className="empty-state-icon-container">
                    <div className="empty-state-icon-wrapper">
                      <div className="empty-state-icon-circle">
                        <i className="bi bi-collection-play empty-state-icon"></i>
                      </div>
                      <div className="empty-state-icon-glow"></div>
                    </div>
                    <div className="empty-state-particles">
                      <div className="particle particle-1"></div>
                      <div className="particle particle-2"></div>
                      <div className="particle particle-3"></div>
                      <div className="particle particle-4"></div>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="empty-state-title">Your List is Empty</h2>
                  
                  {/* Description */}
                  <p className="empty-state-description">
                    Start building your personal collection by adding movies and series you love.
                    Your saved titles will appear here for easy access.
                  </p>

                  {/* Action Buttons */}
                  <div className="empty-state-actions">
                    <Link to="/" className="empty-state-btn empty-state-btn-primary">
                      <div className="btn-content">
                        <i className="bi bi-search btn-icon"></i>
                        <span className="btn-text">Discover Movies</span>
                      </div>
                      <div className="btn-shine"></div>
                    </Link>
                    <Link to="/films" className="empty-state-btn empty-state-btn-secondary">
                      <div className="btn-content">
                        <i className="bi bi-film btn-icon"></i>
                        <span className="btn-text">Browse Films</span>
                      </div>
                    </Link>
                  </div>

                  {/* Decorative Elements */}
                  <div className="empty-state-decoration">
                    <div className="decoration-line decoration-line-1"></div>
                    <div className="decoration-line decoration-line-2"></div>
                    <div className="decoration-dot decoration-dot-1"></div>
                    <div className="decoration-dot decoration-dot-2"></div>
                    <div className="decoration-dot decoration-dot-3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      ) : (
          <>
            {/* Search and Filter Controls */}
            <div className="row mb-5">
              <div className="col-12">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="row g-3 align-items-center">
                      {/* Search Bar */}
                      <div className="col-12 col-md-3">
                        <div className="input-group">
                          <span className="input-group-text bg-transparent border-end-0">
                            <i className="bi bi-search text-muted"></i>
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search your list..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                      </div>

                      {/* Filter Dropdown */}
                      <div className="col-12 col-md-3">
                        <select 
                          className="form-select"
                          value={filterBy}
                          onChange={(e) => setFilterBy(e.target.value)}
                        >
                          <option value="all">All Items</option>
                          <option value="movies">Movies Only</option>
                          <option value="series">Series Only</option>
                          <option value="recent">Recently Added</option>
                          {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
                      
                      {/* Sort Dropdown */}
                      <div className="col-12 col-md-3">
                        <select 
                          className="form-select"
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                        >
                          <option value="dateAdded">Recently Added</option>
                          <option value="title">Title A-Z</option>
                          <option value="year">Year (Newest)</option>
                          <option value="rating">Rating (Highest)</option>
                        </select>
                      </div>
                      
                      {/* View Mode Toggle */}
                      <div className="col-12 col-md-3">
                        <div className="btn-group w-100" role="group">
                          <button
                            type="button"
                            className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setViewMode('grid')}
                          >
                            <i className="bi bi-grid-3x3-gap"></i>
                          </button>
                          <button
                            type="button"
                            className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setViewMode('list')}
                          >
                            <i className="bi bi-list"></i>
                          </button>
                        </div>
                      </div>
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
                    {sortedAndFilteredItems.length} Item{sortedAndFilteredItems.length !== 1 ? 's' : ''} in Your List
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

            {/* Movies Grid/List */}
            {sortedAndFilteredItems.length === 0 ? (
              <div className="text-center py-5">
                <div className="card border-0 shadow-sm mx-auto" style={{maxWidth: '500px'}}>
                  <div className="card-body p-5">
                    <div className="display-1 text-muted mb-4">
                      <i className="bi bi-search"></i>
                    </div>
                    <h4 className="fw-bold mb-3">No Items Found</h4>
                    <p className="text-muted mb-4">
                      {searchTerm 
                        ? `No items match "${searchTerm}". Try a different search term.`
                        : `No items found with the current filter.`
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
                        <i className="bi bi-plus me-2"></i>Add Items
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              viewMode === 'grid' ? (
                <MovieGrid movies={sortedAndFilteredItems} />
              ) : (
                <div className="row">
                  {sortedAndFilteredItems.map((item) => (
                    <div key={item.id} className="col-12 mb-3">
                      <div className="card border-0 shadow-sm">
                        <div className="row g-0">
                          <div className="col-md-2">
                            <img
                              src={item.poster}
                              className="img-fluid rounded-start h-100"
                              alt={item.title}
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
                                  <Link to={`/movie/${item.id}`} className="text-decoration-none text-white">
                                    {item.title}
                                  </Link>
                                </h5>
                                <div className="d-flex gap-2">
                                  <span className="badge bg-warning text-dark">
                                    <i className="bi bi-star-fill me-1"></i>{item.rating}
                                  </span>
                                  <span className="badge bg-primary">{item.year}</span>
                                </div>
                              </div>
                              <div className="d-flex flex-wrap gap-2 mb-2">
                                <span className="badge bg-secondary">{item.category}</span>
                                <span className="badge bg-info">
                                  <i className="bi bi-clock me-1"></i>{item.duration} min
                                </span>
                                {item.isNew && <span className="badge bg-danger">New</span>}
                                {item.isTop10 && <span className="badge bg-warning text-dark">Top 10</span>}
                              </div>
                              <p className="card-text text-muted flex-grow-1">{item.synopsis}</p>
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="text-muted small">
                                  <i className="bi bi-camera-reels me-1"></i>{item.director}
                                </div>
                                <div className="d-flex gap-2">
                                  <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => removeFromList(item.id)}
                                  >
                                    <i className="bi bi-trash me-1"></i>Remove
                                  </button>
                                  <Link to={`/movie/${item.id}`} className="btn btn-outline-primary btn-sm">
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

            {/* Quick Actions */}
            {totalItems > 0 && (
              <div className="row mt-5">
                <div className="col-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body p-4">
                      <h5 className="fw-bold mb-3">
                        <i className="bi bi-lightning me-2 text-primary"></i>Quick Actions
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        <Link to="/" className="btn btn-outline-primary">
                          <i className="bi bi-plus-circle me-2"></i>Add More Items
                        </Link>
                        <button 
                          className="btn btn-outline-secondary"
                          onClick={handleShareList}
                          disabled={loadingAction === 'share'}
                        >
                          {loadingAction === 'share' ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Sharing...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-share me-2"></i>Share List
                            </>
                          )}
                        </button>
                        <button 
                          className="btn btn-outline-info"
                          onClick={handleExportList}
                          disabled={loadingAction === 'export'}
                        >
                          {loadingAction === 'export' ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Generating PDF...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-file-earmark-pdf me-2"></i>Export to PDF
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Collection Statistics */}
            {totalItems > 0 && (
              <div className="row mt-5">
                <div className="col-12">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body p-4">
                      <h5 className="fw-bold mb-3">
                        <i className="bi bi-graph-up me-2 text-primary"></i>Collection Insights
                      </h5>
                      <div className="row g-4">
                        <div className="col-12 col-md-6 col-lg-3">
                          <div className="text-center">
                            <div className="display-6 fw-bold text-primary">
                              {Math.round((moviesCount / totalItems) * 100)}%
                            </div>
                            <small className="text-muted">Movies</small>
                          </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                          <div className="text-center">
                            <div className="display-6 fw-bold text-info">
                              {Math.round((seriesCount / totalItems) * 100)}%
                            </div>
                            <small className="text-muted">Series</small>
                          </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                          <div className="text-center">
                            <div className="display-6 fw-bold text-success">
                              {Math.round((recentlyAdded / totalItems) * 100)}%
                            </div>
                            <small className="text-muted">Added This Week</small>
                          </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-3">
                          <div className="text-center">
                            <div className="display-6 fw-bold text-warning">
                              {Math.round(sortedAndFilteredItems.reduce((acc, item) => acc + (item.rating || 0), 0) / totalItems * 10) / 10}
                            </div>
                            <small className="text-muted">Avg Rating</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Loading Overlay */}
      {loadingAction && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
             style={{backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999}}>
          <div className="text-center text-white">
            <div className="spinner-border text-primary mb-3" role="status" style={{width: '3rem', height: '3rem'}}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h4 className="mb-2">
              {loadingAction === 'share' ? 'Sharing Your List' : 'Generating PDF'}
            </h4>
            <p className="text-muted">
              {loadingAction === 'share' ? 'Preparing to share your collection...' : 'Creating your PDF document...'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}


