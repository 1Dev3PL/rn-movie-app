import { View, Text, Image, FlatList, ActivityIndicator } from "react-native";
import { images } from "@/assets/constants/images";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
import { icons } from "@/assets/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useEffect, useState } from "react";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset
  } = useFetch(() => fetchMovies({ name: searchQuery }), false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        loadMovies()
      } else {
        reset()
      }
    }, 500)

    return () => clearTimeout(timeoutId);
  }, [searchQuery, loadMovies, reset]);

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className={"absolute w-full z-0"} />
      <FlatList
        className={"px-5"}
        data={movies}
        renderItem={({ item }) => <MovieCard movieData={item} />}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
            <View
              className={"w-full flex-row justify-center mt-20 items-center"}
            >
              <Image source={icons.logo} className={"w-14 h-14 mb-5"} />
            </View>
            <View className={"my-5"}>
              <SearchBar
                value={searchQuery}
                onChangeText={(text) => setSearchQuery(text)}
              />
            </View>

            {loading && (
              <ActivityIndicator
                size={"large"}
                color={"#0000FF"}
                className={"my-3"}
              />
            )}

            {error && (
              <Text className={"text-red-500 px-5 my-3"}>
                Error: {error.message}
              </Text>
            )}

            {!loading && !error && searchQuery.trim() && movies?.length && (
              <Text className={"text-xl text-white font-bold"}>
                Search results for: <Text className={"text-accent"}>{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className={"mt-10 px-5 items-center"}>
              <Text className={"text-gray-500"}>No movies found</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
