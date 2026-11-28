import { ID, Permission, Query, Role } from "react-native-appwrite";

import { account, tablesDB } from "./appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;

const FAVORITES_TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_FAVORITES_TABLE_ID!;

export const addFavorite = async (movie: Movie) => {
  try {
    // 1. Get the current user
    const user = await account.get();

    // 2. Check whether this movie is already favorited
    const existingFavorite = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: FAVORITES_TABLE_ID,
      queries: [
        Query.equal("userId", user.$id),
        Query.equal("movieId", String(movie.id)),
      ],
    });

    // 3. Prevent duplicate favorites
    if (existingFavorite.rows.length > 0) {
      return existingFavorite.rows[0];
    }

    // 4. Save the favorite movie
    const result = await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: FAVORITES_TABLE_ID,
      rowId: ID.unique(),

      data: {
        userId: user.$id,
        movieId: String(movie.id),
        title: movie.title,
        posterUrl: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "",
      },

      // Only this user can read or delete this row
      permissions: [
        Permission.read(Role.user(user.$id)),
        Permission.delete(Role.user(user.$id)),
      ],
    });

    return result;
  } catch (error) {
    console.log("Error adding favorite:", error);
    throw error;
  }
};
export const removeFavorite = async (movieId: number) => {
  try {
    const user = await account.get();

    const existingFavorite = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: FAVORITES_TABLE_ID,
      queries: [
        Query.equal("userId", user.$id),
        Query.equal("movieId", String(movieId)),
      ],
    });

    if (existingFavorite.rows.length > 0) {
      const favoriteId = existingFavorite.rows[0].$id;

      await tablesDB.deleteRow({
        databaseId: DATABASE_ID,
        tableId: FAVORITES_TABLE_ID,
        rowId: favoriteId,
      });
    }
  } catch (error) {
    console.log("Error removing favorite:", error);
    throw error;
  }
};
export const getFavorites = async () => {
  try {
    const user = await account.get();

    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: FAVORITES_TABLE_ID,
      queries: [Query.equal("userId", user.$id)],
    });

    return result.rows as unknown as Favorite[];
  } catch (error) {
    console.log("Error fetching favorites:", error);
    throw error;
  }
};
