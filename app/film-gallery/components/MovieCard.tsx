"use client";

import { useState } from "react";
import MovieModal from "./MovieModal";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export default function MovieCard({ movie }: { movie: Movie }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer bg-white/90 backdrop-blur p-2 shadow-lg hover:scale-105 transition-transform border border-gray-200"
      >
        <div className="w-full aspect-[2/3] overflow-hidden bg-gray-100">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.jpg"}
            alt={movie.Title}
            className="object-cover w-full h-full"
          />
        </div>

        <h3 className="text-center font-semibold mt-2 text-gray-800 truncate">
          {movie.Title}
        </h3>
        <p className="text-center text-gray-500 text-sm">{movie.Year}</p>
      </div>

      {open && (
        <MovieModal imdbID={movie.imdbID} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
