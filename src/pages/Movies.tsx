
import { useEffect, useMemo, useState } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";

function Movies() {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("title");

  useEffect(() => {
    if (movies.length === 0) {
      void fetchMovies();
    }
  }, [movies.length, fetchMovies]);

  const genres = useMemo(
    () => ["All", ...new Set(movies.map((movie) => movie.genre))],
    [movies]
  );

  const filteredMovies = useMemo(() => {
    return movies
      .filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((movie) =>
        genre === "All" || movie.genre === genre
      )
      .filter((movie) => {
        if (status === "Watched") return movie.watched;
        if (status === "Unwatched") return !movie.watched;
        return true;
      })
      .sort((a, b) => {
        if (sort === "year") return b.year - a.year;
        if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
        return a.title.localeCompare(b.title);
      });
  }, [movies, search, genre, status, sort]);

  if (loading && movies.length === 0) {
    return <div className="collection-message">Loading your movies...</div>;
  }

  if (error) {
    return <div className="collection-message">{error}</div>;
  }

  return (
    <div className="movie-collection">

      <header className="collection-header">
        <div>
          <p className="eyebrow">YOUR PERSONAL CINEMA</p>
          <h1>My Collection<span>.</span></h1>
          <p>Every movie, all in one place.</p>
        </div>

        <div className="collection-count">
          <strong>{movies.length}</strong>
          <span>Movies collected</span>
        </div>
      </header>

      <section className="movie-filters" aria-label="Movie search and filters">

        <div className="search-field">
          <label htmlFor="movie-search">Search movies</label>
          <input
            id="movie-search"
            type="search"
            placeholder="Search by title..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="genre-filter">Genre</label>
          <select
            id="genre-filter"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            {genres.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="status-filter">Watch status</label>
          <select
            id="status-filter"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All movies</option>
            <option value="Watched">Watched</option>
            <option value="Unwatched">Unwatched</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="sort-filter">Sort by</label>
          <select
            id="sort-filter"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="title">Title (A–Z)</option>
            <option value="year">Newest first</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>

      </section>

      <div className="results-heading">
        <h2>All movies</h2>
        <span>{filteredMovies.length} results</span>
      </div>

      {filteredMovies.length > 0 ? (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="collection-empty">
          <h3>No movies found</h3>
          <p>Try changing your search or filters.</p>
          <button
            onClick={() => {
              setSearch("");
              setGenre("All");
              setStatus("All");
              setSort("title");
            }}
          >
            Clear filters
          </button>
        </div>
      )}

    </div>
  );
}

export default Movies;
