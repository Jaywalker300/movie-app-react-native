import { Link } from "expo-router";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { icons } from "../constants/icons";
import { useFavorites } from "../context/FavoritesContext";

const MovieCard = (movie: Movie) => {
  const {
    id,
    poster_path,
    title,
    vote_average,
    release_date,
    original_language,
  } = movie;

  const { isFavorite, toggleFavorite } = useFavorites();

  const [isUpdating, setIsUpdating] = useState(false);

  const favorite = isFavorite(id);

  const handleFavorite = async () => {
    if (isUpdating) return;

    try {
      setIsUpdating(true);
      await toggleFavorite(movie);
    } catch (error) {
      console.log("Error updating favorite:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <View className="w-[30%] relative">
      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={{
              uri: poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                : "https://placehold.co/600x400/1a1a1a/ffffff.png",
            }}
            className="w-full h-52 rounded-lg"
            resizeMode="cover"
          />

          <Text className="text-sm font-bold text-white mt-2" numberOfLines={1}>
            {title}
          </Text>

          <Text className="text-xs text-light-300 font-medium uppercase">
            {original_language}
          </Text>

          <View className="flex-row items-center justify-start gap-x-1">
            <Image source={icons.star} className="size-4" />
            <Text className="text-xs text-white font-bold uppercase">
              {Math.round(vote_average / 2)}
            </Text>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-xs text-light-300 font-medium mt-1">
              {release_date?.split("-")[0]}
            </Text>

            <Text className="text-xs font-medium text-light-300 uppercase">
              Movie
            </Text>
          </View>
        </TouchableOpacity>
      </Link>

      <TouchableOpacity
        onPress={handleFavorite}
        disabled={isUpdating}
        className="absolute top-2 right-2 bg-black/60 rounded-full p-2"
      >
        <Text
          className={favorite ? "text-red-500 text-xl" : "text-white text-xl"}
        >
          {favorite ? "♥" : "♡"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieCard;
