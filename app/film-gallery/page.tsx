import axios from "axios";
import MovieList from "./components/MovieList";
import SearchClient from "./components/SearchClient";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

async function getPopularMovies() {
  const res = await axios.get(
    `https://www.omdbapi.com/?apikey=95d7c78e&s=night`
  );
  return res.data.Search as Movie[];
}

export default async function MoviesPage() {
  const popularMovies = await getPopularMovies();
  const heroMovie = popularMovies?.[0]; // 👈 usamos la primera película para el hero

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1d24] via-[#22252d] to-[#2a2d35] text-white p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 📍 Columna izquierda: título + buscador */}
        <div className="md:col-span-1 flex flex-col justify-start space-y-8">
          {/* Header */}
          <div>
            <div className="mb-4">
              <span className="text-6xl">🎬</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-2 bg-gradient-to-r from-white via-[#e33939] to-[#ff6b6b] bg-clip-text text-transparent leading-tight">
              Galería de Películas
            </h1>
            <p className="text-base md:text-lg text-gray-400 font-light tracking-wide">
              Descubre, busca y explora el mundo del cine
            </p>
          </div>

          {/* 🔎 Buscador (CSR) */}
          <SearchClient />
        </div>

        {/* 🎬 Columna derecha: hero + lista SSR */}
        <div className="md:col-span-2 flex flex-col space-y-12">
          {/* Hero */}
          {heroMovie && (
            <section
              className="relative h-80 rounded-2xl overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage: `url(${heroMovie.Poster})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h2 className="text-4xl font-bold">{heroMovie.Title}</h2>
                <p className="text-gray-300 text-lg">{heroMovie.Year}</p>
              </div>
            </section>
          )}

          {/* Lista SSR */}
          <div>
            <h2 className="text-3xl font-semibold mb-6 border-b-2 border-[#e33939] inline-block pb-1">
              Populares (SSR)
            </h2>
            <MovieList movies={popularMovies} columns="3"/>
          </div>
        </div>
      </div>
    </div>
  );
}
