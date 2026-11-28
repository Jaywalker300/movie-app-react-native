import { icons } from "../../../constants/icons";

import { Link } from "expo-router";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useFavorites } from "../../../context/FavoritesContext";

const Saved = () => {
  const { favorites, isLoading } = useFavorites();

  if (isLoading) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary">
      <View className="items-center pt-10">
        <Text className="text-2xl text-white font-bold mt-5 mb-3">
          Favorites
        </Text>
      </View>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.$id}
        numColumns={3}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          flexGrow: 1,
        }}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 20,
        }}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center gap-5">
            <Image source={icons.save} className="size-10" tintColor="#fff" />
            <Text className="text-gray-500 text-base">No Saved Movies</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Link href={`/movies/${item.movieId}`} asChild>
            <TouchableOpacity className="w-[30%]">
              <Image
                source={{
                  uri:
                    item.posterUrl ||
                    "https://placehold.co/600x400/1a1a1a/ffffff.png",
                }}
                className="w-full h-52 rounded-lg"
                resizeMode="cover"
              />

              <Text
                className="text-sm font-bold text-white mt-2"
                numberOfLines={1}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
};

export default Saved;
