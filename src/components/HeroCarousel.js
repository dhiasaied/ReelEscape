import React, { useState, useEffect } from 'react';

export default function HeroCarousel({ items }) {
  const carouselId = 'heroCarousel';
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div id={carouselId} className="carousel slide hero-carousel position-relative" data-bs-ride="carousel">
      {/* Animated Background Elements */}
      <div className="hero-bg-elements">
        <div className="floating-particle particle-1"></div>
        <div className="floating-particle particle-2"></div>
        <div className="floating-particle particle-3"></div>
        <div className="floating-particle particle-4"></div>
        <div className="floating-particle particle-5"></div>
        <div className="floating-particle particle-6"></div>
      </div>

      {/* Glassmorphism Overlay */}
      <div className="hero-glass-overlay"></div>

      <div className="carousel-inner">
        {items.map((it, idx) => (
          <div
            key={it.id}
            className={`carousel-item ${idx === 0 ? 'active' : ''}`}
            data-bs-interval="8000"
          >
            <div className="hero-slide position-relative">
              <img
                src={it.backdrop}
                className="hero-background"
                alt={it.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/logo512.png';
                  e.currentTarget.style.objectFit = 'contain';
                  e.currentTarget.style.background = 'rgba(0,0,0,.4)';
                }}
              />
              
              {/* Enhanced Overlay with Multiple Layers */}
              <div className="hero-overlay"></div>
              <div className="hero-overlay-secondary"></div>
              <div className="hero-overlay-tertiary"></div>
              
              {/* Animated Content Container */}
              <div className="hero-content">
                <div className="container">
                  <div className="row align-items-center min-vh-100">
                    <div className="col-lg-7 col-xl-6">
                      <div 
                        className={`hero-info ${isLoaded ? 'hero-info-loaded' : ''}`}
                        style={{ animationDelay: `${idx * 0.2}s` }}
                      >
                        {/* Enhanced Brand Section */}
                        <div className="hero-brand-section mb-4">
                          <div className="brand-badge">
                            <i className="bi bi-star-fill me-2"></i>
                            <span>Featured</span>
                          </div>
                          <div className="brand-year">{it.year}</div>
                        </div>

                        {/* Enhanced Movie Title */}
                        <h1 className="hero-title mb-4">
                          <span className="title-line-1">{it.title}</span>
                          <span className="title-line-2">Experience</span>
                        </h1>
                        
                        {/* Enhanced Rating and Duration */}
                        <div className="hero-meta mb-4">
                          <div className="meta-item">
                            <div className="rating-container">
                              <div className="rating-stars">
                                {[...Array(5)].map((_, i) => (
                                  <i key={i} className={`bi bi-star-fill ${i < Math.floor(it.rating / 2) ? 'filled' : ''}`}></i>
                                ))}
                              </div>
                              <span className="rating-text">{it.rating}/10</span>
                            </div>
                          </div>
                          <div className="meta-item">
                            <span className="quality-badge">4K UHD</span>
                          </div>
                          <div className="meta-item">
                            <span className="duration-badge">
                              <i className="bi bi-clock me-1"></i>
                              {formatDuration(it.duration)}
                            </span>
                          </div>
                          <div className="meta-item">
                            <span className="age-badge">+18</span>
                          </div>
                        </div>
                        
                        {/* Enhanced Synopsis */}
                        <div className="hero-synopsis-container mb-4">
                          <p className="hero-synopsis">{it.synopsis}</p>
                          <div className="synopsis-fade"></div>
                        </div>
                        
                        {/* Enhanced Movie Details */}
                        <div className="hero-details mb-4">
                          <div className="details-grid">
                            <div className="detail-card">
                              <div className="detail-icon">
                                <i className="bi bi-people"></i>
                              </div>
                              <div className="detail-content">
                                <span className="detail-label">Cast</span>
                                <span className="detail-value">{it.cast.slice(0, 2).join(', ')}</span>
                              </div>
                            </div>
                            <div className="detail-card">
                              <div className="detail-icon">
                                <i className="bi bi-tags"></i>
                              </div>
                              <div className="detail-content">
                                <span className="detail-label">Genre</span>
                                <span className="detail-value">{it.category}</span>
                              </div>
                            </div>
                            <div className="detail-card">
                              <div className="detail-icon">
                                <i className="bi bi-calendar"></i>
                              </div>
                              <div className="detail-content">
                                <span className="detail-label">Year</span>
                                <span className="detail-value">{it.year}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Enhanced Action Buttons */}
                        <div className="hero-actions">
                          <button 
                            className="btn btn-play-now"
                            onClick={() => window.open(`/movie/${it.id}`, '_blank')}
                          >
                            <div className="btn-content">
                              <div className="btn-icon">
                                <i className="bi bi-play-fill"></i>
                              </div>
                              <div className="btn-text">
                                <span className="btn-main">Play Now</span>
                                <span className="btn-sub">Start watching</span>
                              </div>
                            </div>
                            <div className="btn-glow"></div>
                          </button>
                          
                          <button 
                            className="btn btn-watch-trailer"
                            onClick={() => window.open(`https://www.youtube.com/watch?v=${it.trailerYoutubeId}`, '_blank')}
                          >
                            <div className="btn-content">
                              <div className="btn-icon">
                                <i className="bi bi-play-circle"></i>
                              </div>
                              <div className="btn-text">
                                <span className="btn-main">Trailer</span>
                                <span className="btn-sub">Watch preview</span>
                              </div>
                            </div>
                          </button>

                          <button className="btn btn-add-list">
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>

                        {/* Progress Indicator */}
                        <div className="hero-progress">
                          <div className="progress-bar">
                            <div className="progress-fill"></div>
                          </div>
                          <span className="progress-text">Auto-play in 5s</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Side Visual Elements */}
                    <div className="col-lg-5 col-xl-6">
                      <div className="hero-visual-elements">
                        <div className="visual-card">
                          <div className="card-image">
                            <img src={it.poster} alt={it.title} />
                            <div className="card-overlay">
                              <i className="bi bi-play-circle"></i>
                            </div>
                          </div>
                          <div className="card-info">
                            <h4>{it.title}</h4>
                            <p>{it.category}</p>
                          </div>
                        </div>
                        
                        <div className="floating-elements">
                          <div className="floating-icon icon-1">
                            <i className="bi bi-heart"></i>
                          </div>
                          <div className="floating-icon icon-2">
                            <i className="bi bi-bookmark"></i>
                          </div>
                          <div className="floating-icon icon-3">
                            <i className="bi bi-share"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Enhanced Navigation Arrows */}
      <button className="carousel-control-prev hero-nav-prev" type="button" data-bs-target={`#${carouselId}`} data-bs-slide="prev">
        <div className="nav-arrow-content">
          <i className="bi bi-chevron-left"></i>
          <span className="nav-text">Previous</span>
        </div>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next hero-nav-next" type="button" data-bs-target={`#${carouselId}`} data-bs-slide="next">
        <div className="nav-arrow-content">
          <i className="bi bi-chevron-right"></i>
          <span className="nav-text">Next</span>
        </div>
        <span className="visually-hidden">Next</span>
      </button>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {items.map((_, idx) => (
          <button
            key={idx}
            className={`indicator ${idx === 0 ? 'active' : ''}`}
            data-bs-target={`#${carouselId}`}
            data-bs-slide-to={idx}
          >
            <div className="indicator-progress"></div>
          </button>
        ))}
      </div>

      {/* Bottom Gradient Fade */}
      <div className="hero-bottom-fade"></div>
    </div>
  );
}


