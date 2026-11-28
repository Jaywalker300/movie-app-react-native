import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    addFavorite,
    getFavorites,
    removeFavorite,
} from "../services/favorites";

interface FavoritesContextType {
  favorites: Favorite[];
  isLoading: boolean;
  toggleFavorite: (movie: Movie) => Promise<void>;
  isFavorite: (movieId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const result = await getFavorites();
        setFavorites(result);
      } catch (error) {
        console.log("Error loading favorites:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFavorites();
  }, []);

  const isFavorite = (movieId: number) => {
    return favorites.some((favorite) => favorite.movieId === String(movieId));
  };

  const toggleFavorite = async (movie: Movie) => {
    const alreadyFavorite = isFavorite(movie.id);

    if (alreadyFavorite) {
      const existingFavorite = favorites.find(
        (favorite) => favorite.movieId === String(movie.id),
      );

      if (!existingFavorite) return;

      await removeFavorite(movie.id);

      setFavorites((previous) =>
        previous.filter((favorite) => favorite.movieId !== String(movie.id)),
      );
    } else {
      const result = await addFavorite(movie);

      setFavorites((previous) => [...previous, result as unknown as Favorite]);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isLoading,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside a FavoritesProvider");
  }

  return context;
};
