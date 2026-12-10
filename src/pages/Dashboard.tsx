
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";
import "./Dashboard.css";

function Dashboard() {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  useEffect(() => {
    if (movies.length === 0) {
      void fetchMovies();
    }
  }, [movies.length, fetchMovies]);

  const watchedMovies = movies.filter((movie) => movie.watched);
  const unwatchedMovies = movies.filter((movie) => !movie.watched);

  const featuredMovie =
    movies.find((movie) => movie.title === "A Bronx Tale") ?? movies[0];

  const averageRating =
    movies.filter((movie) => movie.rating !== null).length > 0
      ? (
          movies
            .filter((movie) => movie.rating !== null)
            .reduce((total, movie) => total + (movie.rating ?? 0), 0) /
          movies.filter((movie) => movie.rating !== null).length
        ).toFixed(1)
      : "—";

  if (loading && movies.length === 0) {
    return <div className="dashboard-message">Loading your collection...</div>;
  }

  if (error) {
    return <div className="dashboard-message">{error}</div>;
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <p className="eyebrow">YOUR PERSONAL CINEMA</p>
          <h1>Welcome to <span>ReelTrack.</span></h1>
          <p className="dashboard-subtitle">
            Every film has a story. Keep track of yours.
          </p>
        </div>

        <Link to="/movies" className="gold-button">
          Explore collection
        </Link>
      </header>

      <section className="stats-grid" aria-label="Collection statistics">
        <article className="stat-card">
          <p>Total movies</p>
          <h2>{movies.length}</h2>
          <span>In your collection</span>
        </article>

        <article className="stat-card">
          <p>Watched</p>
          <h2>{watchedMovies.length}</h2>
          <span>Films completed</span>
        </article>

        <article className="stat-card">
          <p>Watchlist</p>
          <h2>{unwatchedMovies.length}</h2>
          <span>Waiting to be watched</span>
        </article>

        <article className="stat-card">
          <p>Average rating</p>
          <h2>{averageRating}<small>/10</small></h2>
          <span>Your movie ratings</span>
        </article>
      </section>

      {featuredMovie && (
        <section className="featured-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE FEATURED FILM</p>
              <h2>Your favourite.</h2>
            </div>
            <span className="featured-label">★ EDITOR'S PICK</span>
          </div>

          <div className="featured-movie">
            <img
              src={featuredMovie.poster}
              alt={`Poster for ${featuredMovie.title}`}
            />

            <div className="featured-info">
              <p className="eyebrow">YOUR PERSONAL CLASSIC</p>
              <h3>{featuredMovie.title}</h3>

              <p className="featured-meta">
                {featuredMovie.year} <span>•</span> {featuredMovie.genre}
                <span>•</span> {featuredMovie.runtime} min
              </p>

              <p className="featured-description">
                {featuredMovie.description}
              </p>

              <div className="featured-rating">
                ★ {featuredMovie.rating ?? "Not rated"} / 10
              </div>

              <Link
                to={`/movies/${featuredMovie.id}`}
                className="gold-button"
              >
                Discover film →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="collection-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HANDPICKED BY YOU</p>
            <h2>Recently added</h2>
          </div>

          <Link to="/movies" className="text-link">
            View all movies →
          </Link>
        </div>

        {movies.length > 0 ? (
          <div className="movie-grid">
            {movies.slice(0, 4).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="dashboard-message">
            Your collection is empty. Add your first movie to get started.
          </p>
        )}
      </section>

    </div>
  );
}

export default Dashboard;
