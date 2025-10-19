import MovieCard from "./MovieCard";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

interface MovieListProps {
  movies: Movie[];
  columns?: "2" | "3" | "4"; // 👈 número máximo de columnas (opcional)
}

export default function MovieList({ movies, columns = "4" }: MovieListProps) {
  if (!movies || movies.length === 0)
    return <p className="text-white text-center">No hay resultados</p>;

  // Mapa de clases según el número de columnas
  const columnClasses: Record<string, string> = {
    "2": "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4",
    "3": "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4",
    "4": "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4",
  };

  return (
    <div className={columnClasses[columns]}>
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
