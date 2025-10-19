"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface MovieDetail {
  Title: string;
  Year: string;
  Genre: string;
  Plot: string;
  Poster: string;
  Director: string;
  imdbRating: string;
}

export default function MovieModal({
  imdbID,
  onClose,
}: {
  imdbID: string;
  onClose: () => void;
}) {
  const [movie, setMovie] = useState<MovieDetail | null>(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=95d7c78e&i=${imdbID}`)
      .then((res) => setMovie(res.data));
  }, [imdbID]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      {/* Fondo difuminado y centrado */}
      <div className="bg-white rounded-2xl p-6 w-full max-w-4xl relative shadow-2xl overflow-hidden">
        {/* Botón de cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black text-xl font-bold"
        >
          ✖
        </button>

        {/* Contenido principal en dos columnas */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Imagen */}
          <div className="md:w-1/3 flex-shrink-0">
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.jpg"}
              alt={movie.Title}
              className="rounded-lg shadow-lg w-full object-cover"
            />
          </div>

          {/* Detalles */}
          <div className="md:w-2/3 overflow-y-auto max-h-[70vh] pr-2">
            <h2 className="text-3xl font-bold mb-2 text-gray-800">
              {movie.Title}{" "}
              <span className="text-gray-500 text-lg">({movie.Year})</span>
            </h2>

            <p className="text-gray-700 mb-3">{movie.Plot}</p>

            <ul className="text-gray-700 space-y-1">
              <li>
                🎭 <strong>Género:</strong> {movie.Genre}
              </li>
              <li>
                🎬 <strong>Director:</strong> {movie.Director}
              </li>
              <li>
                ⭐ <strong>IMDB:</strong> {movie.imdbRating}
              </li>
            </ul>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                ℹ️ Información obtenida de OMDb API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
