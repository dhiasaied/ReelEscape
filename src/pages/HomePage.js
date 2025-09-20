import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import HeroCarousel from '../components/HeroCarousel';
import FeaturesSection from '../components/FeaturesSection';
import { movies, categories, searchMovies } from '../data/movies';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get('category');

  const featured = useMemo(
    () => movies.filter((m) => m.id !== 'mad-max-fury-road').slice(0, Math.min(3, movies.length)),
    []
  );
  const top10 = useMemo(() => movies.filter((m) => m.isTop10).slice(0, 10), []);
  const newOnes = useMemo(() => movies.filter((m) => m.isNew).slice(0, 12), []);
  const filtered = useMemo(() => searchMovies(query), [query]);

  return (
    <div>
      <HeroCarousel items={featured} />
      
      <div className="container py-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            const next = new URLSearchParams(location.search);
            if (!cat) {
              next.delete('category');
            } else {
              next.set('category', cat);
            }
            navigate(`${location.pathname}?${next.toString()}`, { replace: true });
          }}
        />

        {!query && selectedCategory && (
          <Section title={selectedCategory}>
            <MovieGrid movies={movies.filter((m) => m.category === selectedCategory)} />
          </Section>
        )}

        {!query && !selectedCategory && (
          <>
            <Section title="Top 10">
              <MovieGrid movies={top10} />
            </Section>

            <Section title="New Releases">
              <MovieGrid movies={newOnes} />
            </Section>

            {categories.map((cat) => (
              <Section key={cat} title={cat}>
                <MovieGrid movies={movies.filter((m) => m.category === cat)} />
              </Section>
            ))}
          </>
        )}

        {query && (
          <Section title={`Results for "${query}"`}>
            <MovieGrid movies={filtered} />
          </Section>
        )}
      </div>
      
      {/* Features Section - Only show when not searching */}
      {!query && <FeaturesSection />}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-4">
      <div className="d-flex align-items-center mb-2">
        <h4 className="m-0">{title}</h4>
        <div className="ms-3 flex-grow-1 border-top" />
      </div>
      {children}
    </section>
  );
}


