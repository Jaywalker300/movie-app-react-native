export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",

  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(`TMDB Error ${response.status}: ${errorBody}`);
  }

  const data = await response.json();

  return data.results;
};

export const fetchMovieDetails = async (
  MovieId: string,
): Promise<MovieDetails> => {
  try {
    const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${MovieId}}`, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) throw new Error("Failed to fetch movie details");
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    throw Error;
  }
};
