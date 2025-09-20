import React from 'react';
import { Link } from 'react-router-dom';
import { useMyList } from '../context/MyListContext';

export default function MovieCard({ movie }) {
  const { ids, toggle } = useMyList();
  const inList = ids.includes(movie.id);
  
  return (
    <div className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4">
      <div className="card h-100 border-0 shadow-sm movie-card position-relative glass-morphism-dark">
        <Link to={`/movie/${movie.id}`} className="text-decoration-none">
          <div className="position-relative overflow-hidden">
            <img
              src={movie.poster}
              className="card-img-top"
              alt={movie.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/logo192.png';
                e.currentTarget.style.objectFit = 'contain';
                e.currentTarget.style.background = 'rgba(255,255,255,.06)';
              }}
            />
            
            {/* Rating Badge */}
            <div className="rating-pill">
              <i className="bi bi-star-fill me-1"></i>
              {movie.rating}
            </div>
            
            {/* Top 10 and New Badges */}
            {(movie.isNew || movie.isTop10) && (
              <div className="corner-badge">
                {movie.isNew && (
                  <span className="badge rounded-pill text-bg-danger me-1 pulse-ring">
                    <i className="bi bi-lightning-charge-fill me-1"></i>New
                  </span>
                )}
                {movie.isTop10 && (
                  <span className="badge rounded-pill text-bg-warning pulse-ring">
                    <i className="bi bi-trophy-fill me-1"></i>Top 10
                  </span>
                )}
              </div>
            )}
            
            {/* Hover Overlay */}
            <div className="movie-overlay">
              <div className="overlay-content">
                <button 
                  className="btn btn-play-overlay"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`/movie/${movie.id}`, '_blank');
                  }}
                >
                  <i className="bi bi-play-fill"></i>
                </button>
                <button 
                  className="btn btn-info-overlay"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`/movie/${movie.id}`, '_blank');
                  }}
                >
                  <i className="bi bi-info-circle"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="card-body">
            <h6 className="card-title text-truncate mb-2 text-white fw-semibold">{movie.title}</h6>
            <div className="d-flex justify-content-between align-items-center small">
              <span className="badge badge-soft" data-category={movie.category}>
                {movie.category}
              </span>
              <span className="text-muted">{movie.year}</span>
            </div>
          </div>
        </Link>
        
        {/* My List Button */}
        <button
          type="button"
          className={`btn btn-sm position-absolute top-0 end-0 m-2 ${inList ? 'btn-success' : 'btn-outline-light'} my-list-btn`}
          title={inList ? 'Remove from My List' : 'Add to My List'}
          onClick={(e) => {
            e.preventDefault();
            toggle(movie.id);
          }}
        >
          <i className={`bi ${inList ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
        </button>
      </div>
    </div>
  );
}


