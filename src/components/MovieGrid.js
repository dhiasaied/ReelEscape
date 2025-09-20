import React from 'react';
import MovieCard from './MovieCard';

export default function MovieGrid({ movies }) {
  return (
    <div className="movie-grid-container">
      <div className="movie-grid-scroll">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
}


