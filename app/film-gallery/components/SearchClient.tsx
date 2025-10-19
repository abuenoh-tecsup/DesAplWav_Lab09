"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import MovieList from "./MovieList";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function SearchClient() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.length > 2) {
        setLoading(true);
        axios
          .get(`https://www.omdbapi.com/?apikey=95d7c78e&s=${query}`)
          .then((res) => setResults(res.data.Search || []))
          .finally(() => setLoading(false));
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="bg-white/90 rounded-xl p-4 shadow-xl">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔎 Buscar películas o series..."
        className="w-full px-4 py-2 rounded-md border border-gray-300 
             focus:ring-2 focus:ring-blue-500 outline-none
             text-gray-900 placeholder-gray-500 bg-white"
      />

      {loading && <p className="text-center text-gray-500 mt-2">Buscando...</p>}

      {results.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Resultados (CSR)
          </h3>
          <MovieList movies={results} columns="2"/>
        </div>
      )}
    </div>
  );
}
