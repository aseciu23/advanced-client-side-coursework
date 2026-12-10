
import { create } from "zustand";
import type { Movie } from "../types/Movie";
import { getMovies } from "../services/movieService";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string | null;

  fetchMovies: () => Promise<void>;
  addMovie: (movie: Omit<Movie, "id">) => void;
  updateMovie: (id: number, updatedMovie: Partial<Movie>) => void;
  deleteMovie: (id: number) => void;
  toggleWatched: (id: number) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  // Initial state
  movies: [],
  loading: false,
  error: null,

  // Load movies from our JSON file
  fetchMovies: async () => {
    set({ loading: true, error: null });

    try {
      const movies = await getMovies();

      set({
        movies,
        loading: false
      });
    } catch {
      set({
        error: "Unable to load movies. Please try again.",
        loading: false
      });
    }
  },

  // Add a new movie
  addMovie: (movie) => {
    const newMovie: Movie = {
      ...movie,
      id: Date.now()
    };

    set((state) => ({
      movies: [...state.movies, newMovie]
    }));
  },

  // Update an existing movie
  updateMovie: (id, updatedMovie) => {
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === id
          ? { ...movie, ...updatedMovie }
          : movie
      )
    }));
  },

  // Delete a movie
  deleteMovie: (id) => {
    set((state) => ({
      movies: state.movies.filter((movie) => movie.id !== id)
    }));
  },

  // Change a movie's watched status
  toggleWatched: (id) => {
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    }));
  }
}));
