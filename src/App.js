import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch('/api/movies');
        const payload = await response.json();
        setMovies(payload);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
    }

    getData();
  }, []);

  async function getMovieDetails(id) {
    try {
      const response = await fetch(`/api/movies/${id}`);
      const data = await response.json();
      setSelectedMovie(data);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    }
  }

  // Movie Details Page
  if (selectedMovie) {
    return (
      <div className="container">
        <button
          className="back-btn"
          onClick={() => setSelectedMovie(null)}
        >
          ← Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => (
          <p key={key}>
            <strong>
              {key.replace(/_/g, ' ').toUpperCase()}:
            </strong>{' '}
            {key === 'release_date'
              ? new Date(value).toLocaleDateString()
              : key === 'runtime'
              ? `${value} minutes`
              : String(value)}
          </p>
        ))}
      </div>
    );
  }

  // Movie List Page
  return (
    <div className="container">
      <h1>Movie Collection</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => getMovieDetails(movie.id)}
          >
            <h3>{movie.title}</h3>

            <p>
              <strong>Tagline:</strong>{' '}
              {movie.tagline || 'No tagline available'}
            </p>

            <p>
              <strong>Rating:</strong>{' '}
              {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;