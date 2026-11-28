import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StatusBar, View } from "react-native";
import { FavoritesProvider } from "../../context/FavoritesContext";
import { getCurrentUser } from "../../services/auth";

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const user = await getCurrentUser();
        console.log("Authenticated user:", user.$id);
        setIsAuthenticated(true);
      } catch (error) {
        console.log("Authentication error:", error);
      }
    };

    initializeAuth();
  }, []);

  if (!isAuthenticated) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  return (
    <FavoritesProvider>
      <>
        <StatusBar hidden={true} />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="movies/[id]" options={{ headerShown: false }} />
        </Stack>
      </>
    </FavoritesProvider>
  );
}
