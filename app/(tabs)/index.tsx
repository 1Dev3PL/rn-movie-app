import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import { icons } from "@/assets/constants/icons";
import { images } from "@/assets/constants/images";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";

export default function Index() {
  const router = useRouter();
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ name: "" }));

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className={"absolute w-full z-0"} />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className={"w-14 h-14 mt-20 mb-5 mx-auto"} />
        <View className={"flex-1 mt-5"}>
          <SearchBar onPress={() => router.push("/search")} />
          {moviesLoading && (
            <ActivityIndicator
              size={"large"}
              color={"#0000FF"}
              className={"mt-10 self-center"}
            />
          )}
          {moviesError && <Text>Error: {moviesError.message}</Text>}
          {movies && (
            <>
              <Text className={"text-lg text-white font-bold mt-5 mb-3"}>
                Latest Movies
              </Text>
              <FlatList
                className={"mt-2 pb-32"}
                data={movies}
                renderItem={({ item }) => <MovieCard movieData={item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 20,
                }}
                scrollEnabled={false}
              />
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
