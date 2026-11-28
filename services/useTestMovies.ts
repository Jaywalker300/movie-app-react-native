import { useEffect, useState } from "react";

const TOKEN = process.env.EXPO_PUBLIC_MOVIE_API_KEY;

export default function useTestMovies() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!TOKEN) {
          throw new Error("TMDB token is missing!");
        }

        const response = await fetch(
          "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc",
          {
            method: "GET",
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${TOKEN}`,
            },
          },
        );

        const result = await response.json();

        console.log("TMDB STATUS:", response.status);
        console.log("TMDB RESPONSE:", result);

        if (!response.ok) {
          throw new Error(result.status_message || "Failed to fetch movies");
        }

        setMovies(result.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return { movies, loading, error };
}
