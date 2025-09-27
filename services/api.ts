import { Movie } from "@/services/types";

export const KINOPOISK_CONFIG = {
  BASE_URL: "https://api.kinopoisk.dev/v1.4",
  headers: {
    accept: "application/json",
    "x-api-key": process.env.EXPO_PUBLIC_MOVIE_API_KEY!,
  },
};

export const fetchMovies = async ({
  name,
}: {
  name?: string;
}): Promise<Movie[]> => {
  const endpoint = name
    ? `${KINOPOISK_CONFIG.BASE_URL}/movie/search?query=${name}&page=1&limit=10`
    : `${KINOPOISK_CONFIG.BASE_URL}/movie?page=1&limit=10`;

  const res = await fetch(endpoint, { headers: KINOPOISK_CONFIG.headers });

  if (!res.ok) {
    throw new Error(`Failed to fetch movies: ${res.statusText}`);
  }

  const data = await res.json();

  return data.docs;
};

export const fetchMovieDetails = async (movieId: string): Promise<Movie> => {
  const res = await fetch(`${KINOPOISK_CONFIG.BASE_URL}/movie/${movieId}`, {
    headers: KINOPOISK_CONFIG.headers,
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch movie details: ${res.statusText}`);
  }

  return await res.json();
};
