import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById } from '../data/movies';
import { useMyList } from '../context/MyListContext';

export default function MoviePage() {
  const { id } = useParams();
  const movie = getMovieById(id);
  const { ids, toggle } = useMyList();
  const inList = ids.includes(id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  if (!movie) {
    return (
      <div className="container-fluid px-0">
        <div className="hero-section d-flex align-items-center justify-content-center" style={{minHeight: '100vh'}}>
          <div className="text-center">
            <div className="display-1 text-muted mb-4">
              <i className="bi bi-film"></i>
            </div>
            <h1 className="holographic-text mb-4">Movie Not Found</h1>
            <p className="text-muted mb-4">The movie you're looking for doesn't exist.</p>
            <Link to="/" className="btn liquid-button">
              <i className="bi bi-house me-2"></i>Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePlayTrailer = () => {
    setShowTrailer(true);
    setIsPlaying(true);
  };

  const handleCloseTrailer = () => {
    setShowTrailer(false);
    setIsPlaying(false);
  };

  return (
    <div className="container-fluid px-0">
      {/* Hero Section with Movie Backdrop */}
      <div 
        className="hero-section position-relative d-flex align-items-center"
        style={{
          minHeight: '100vh',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${movie.backdrop || movie.poster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Animated Background Particles */}
        <div className="particle-bg position-absolute w-100 h-100"></div>
        
        {/* Cyber Grid Overlay */}
        <div className="cyber-grid position-absolute w-100 h-100"></div>

        <div className="container position-relative z-3">
          <div className="row align-items-center min-vh-100">
            <div className="col-12 col-lg-8">
              {/* Movie Title with Glitch Effect */}
              <div className="mb-4">
                <h1 className="display-2 fw-bold text-white mb-3 glitch" data-text={movie.title}>
                  {movie.title}
                </h1>
                <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    <i className="bi bi-calendar3 me-2"></i>{movie.year}
                  </span>
                  <span className="badge bg-warning text-dark fs-6 px-3 py-2">
                    <i className="bi bi-clock me-2"></i>{movie.duration} min
                  </span>
                  <span className="badge bg-info fs-6 px-3 py-2">
                    <i className="bi bi-tag me-2"></i>{movie.category}
                  </span>
                  <span className="badge bg-success fs-6 px-3 py-2">
                    <i className="bi bi-star-fill me-2"></i>{movie.rating}/10
                  </span>
                </div>
              </div>

              {/* Movie Synopsis */}
              <div className="glass-morphism-dark p-4 rounded-4 mb-4">
                <p className="lead text-white mb-0">{movie.synopsis}</p>
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap gap-3 mb-4">
                <button 
                  className="btn liquid-button btn-lg"
                  onClick={handlePlayTrailer}
                >
                  <i className="bi bi-play-fill me-2"></i>Watch Trailer
                </button>
                
                <button 
                  className={`btn btn-lg ${inList ? 'btn-success' : 'btn-outline-light'}`}
                  onClick={() => toggle(id)}
                >
                  <i className={`bi ${inList ? 'bi-check-lg' : 'bi-plus-lg'} me-2`}></i>
                  {inList ? 'In My List' : 'Add to My List'}
                </button>
                
                <button className="btn btn-outline-light btn-lg">
                  <i className="bi bi-heart-fill me-2"></i>Favorite
                </button>
                
                <button className="btn btn-outline-light btn-lg">
                  <i className="bi bi-share-fill me-2"></i>Share
                </button>
              </div>

              {/* Director & Cast */}
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <div className="glass-morphism-dark p-3 rounded-3">
                    <h6 className="text-warning mb-2">
                      <i className="bi bi-camera-reels me-2"></i>Director
                    </h6>
                    <p className="text-white mb-0">{movie.director}</p>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="glass-morphism-dark p-3 rounded-3">
                    <h6 className="text-warning mb-2">
                      <i className="bi bi-people me-2"></i>Cast
                    </h6>
                    <p className="text-white mb-0">{movie.cast.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Movie Poster Card */}
            <div className="col-12 col-lg-4 mt-5 mt-lg-0">
              <div className="card-3d">
                <div className="card-3d-inner">
                  <div className="card-3d-front">
                    <div className="card border-0 shadow-lg overflow-hidden rounded-4">
                      <div className="position-relative">
                        <img 
                          src={movie.poster} 
                          alt={movie.title} 
                          className="card-img-top w-100"
                          style={{aspectRatio: '2/3', objectFit: 'cover'}}
                        />
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="badge bg-warning text-dark fs-6 px-3 py-2">
                            <i className="bi bi-star-fill me-1"></i>{movie.rating}
                          </span>
                        </div>
                        <div className="position-absolute bottom-0 start-0 end-0 p-3">
                          <div className="glass-morphism-dark rounded-3 p-2">
                            <h5 className="text-white mb-1">{movie.title}</h5>
                            <small className="text-muted">{movie.year} • {movie.duration}min</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-3d-back">
                    <div className="card border-0 shadow-lg h-100 d-flex align-items-center justify-content-center rounded-4 glass-morphism-dark">
                      <div className="text-center text-white p-4">
                        <i className="bi bi-play-circle display-1 text-primary mb-3"></i>
                        <h5>Click to Play</h5>
                        <p className="text-muted">Watch the trailer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="position-absolute top-0 end-0 m-5 floating">
          <div className="glass-morphism p-3 rounded-circle">
            <i className="bi bi-bookmark-heart text-warning fs-4"></i>
          </div>
        </div>
        
        <div className="position-absolute bottom-0 start-0 m-5 floating" style={{animationDelay: '2s'}}>
          <div className="glass-morphism p-3 rounded-circle">
            <i className="bi bi-star text-info fs-4"></i>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.9)'}}>
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content glass-morphism-dark border-0">
              <div className="modal-header border-0">
                <h5 className="modal-title text-white">
                  <i className="bi bi-play-circle me-2"></i>{movie.title} - Trailer
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={handleCloseTrailer}
                ></button>
              </div>
              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?autoplay=1`}
                    title={movie.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Movie Details Section */}
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-12">
            <div className="card border-0 shadow-lg glass-morphism-dark">
              <div className="card-body p-5">
                <h3 className="holographic-text mb-4">
                  <i className="bi bi-info-circle me-3"></i>Movie Details
                </h3>
                
                <div className="row g-4">
                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="text-center">
                      <div className="display-6 text-primary mb-2">
                        <i className="bi bi-calendar3"></i>
                      </div>
                      <h6 className="text-warning">Release Year</h6>
                      <p className="text-white mb-0">{movie.year}</p>
                    </div>
                  </div>
                  
                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="text-center">
                      <div className="display-6 text-success mb-2">
                        <i className="bi bi-clock"></i>
                      </div>
                      <h6 className="text-warning">Duration</h6>
                      <p className="text-white mb-0">{movie.duration} minutes</p>
                    </div>
                  </div>
                  
                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="text-center">
                      <div className="display-6 text-info mb-2">
                        <i className="bi bi-tag"></i>
                      </div>
                      <h6 className="text-warning">Category</h6>
                      <p className="text-white mb-0">{movie.category}</p>
                    </div>
                  </div>
                  
                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="text-center">
                      <div className="display-6 text-warning mb-2">
                        <i className="bi bi-star-fill"></i>
                      </div>
                      <h6 className="text-warning">Rating</h6>
                      <p className="text-white mb-0">{movie.rating}/10</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Home Button */}
      <div className="position-fixed bottom-0 end-0 m-4 z-3">
        <Link to="/" className="btn btn-primary btn-lg rounded-circle shadow-lg pulse-ring">
          <i className="bi bi-house"></i>
        </Link>
      </div>
    </div>
  );
}


