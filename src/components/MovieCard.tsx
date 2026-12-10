
import { Link } from "react-router-dom";
import type { Movie } from "../types/Movie";
import { useMovieStore } from "../store/movieStore";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const toggleWatched = useMovieStore(
    (state) => state.toggleWatched
  );

  const deleteMovie = useMovieStore(
    (state) => state.deleteMovie
  );

  return (
    <article className="movie-card">
      <Link to={`/movies/${movie.id}`} className="movie-card-link">
        <img
          src={movie.poster}
          alt={`Poster for ${movie.title}`}
          className="movie-poster"
        />

        <div className="movie-card-info">
          <h3>{movie.title}</h3>
          <p>{movie.year} · {movie.genre}</p>
          <p>{movie.runtime} minutes</p>

          {movie.rating !== null && (
            <p>Rating: {movie.rating}/10</p>
          )}
        </div>
      </Link>

      <div className="movie-card-actions">
        <button
          type="button"
          onClick={() => toggleWatched(movie.id)}
        >
          {movie.watched ? "Mark Unwatched" : "Mark Watched"}
        </button>

        <button
          type="button"
          onClick={() => deleteMovie(movie.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
