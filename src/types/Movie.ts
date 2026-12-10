
export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  director: string;
  description: string;
  poster: string;
  runtime: number;
  rating: number | null;
  watched: boolean;
  dateAdded: string;
}
