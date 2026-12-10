
import type { Movie } from "../types/Movie";

const MOVIES_URL = "/data/movies.json";

export const getMovies = async (): Promise<Movie[]> => {
  const response = await fetch(MOVIES_URL);

  if (!response.ok) {
    throw new Error("Failed to load movies. Please try again.");
  }

  const movies: Movie[] = await response.json();

  return movies;
};

export const getMovieById = async (
  id: number
): Promise<Movie | undefined> => {
  const movies = await getMovies();

  return movies.find((movie) => movie.id === id);
};
