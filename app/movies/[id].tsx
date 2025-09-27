import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovieDetails } from "@/services/api";
import { icons } from "@/assets/constants/icons";
import { push } from "expo-router/build/global-state/routing";

const MovieInfo = ({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) => {
  return (
    <View className={"flex-col items-start justify-center mt-5"}>
      <Text className={"text-light-200 font-normal text-sm"}>{label}</Text>
      <Text className={"text-light-100 font-bold text-sm mt-2"}>
        {value || "N/A"}
      </Text>
    </View>
  );
};

const MovieDetails = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const {
    data: movieDetails,
    loading,
    error,
  } = useFetch(() => fetchMovieDetails(id as string));

  return (
    <View className={"bg-primary flex-1"}>
      {loading && (
        <ActivityIndicator
          size={"large"}
          color={"#0000FF"}
          className={"mt-10 self-center"}
        />
      )}
      {error && <Text>Error: {error.message}</Text>}
      {!loading && !error && movieDetails && (
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 80,
          }}
        >
          <View>
            <Image
              source={{
                uri:
                  movieDetails?.poster?.url ||
                  "https://placehold.co/600x400/1a1a1a/fffffff.png",
              }}
              className={"w-full h-[550px]"}
            />
          </View>
          <View className={"flex-col items-start justify-center mt-5 px-5"}>
            <Text className={"text-white font-bold text-xl"}>
              {movieDetails?.name}
            </Text>
            <View className={"flex-row items-center gap-x-1 mt-2"}>
              <Text className={"text-light-200 text-sm"}>
                {movieDetails?.year}
              </Text>
            </View>
            <View
              className={
                "flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2"
              }
            >
              <Image
                source={icons.star}
                className={"size-4"}
                tintColor={"#ffe010"}
              />
              <Text className={"text-white font-bold text-sm"}>
                {movieDetails?.rating.imdb || 0}/10
              </Text>
              <Text className={"text-light-200"}>
                ({movieDetails?.votes.imdb || 0} votes)
              </Text>
            </View>
            <MovieInfo label={"Overview"} value={movieDetails?.description} />
            <MovieInfo
              label={"Genres"}
              value={movieDetails?.genres
                .map((genre) => genre.name)
                .join(" - ")}
            />
          </View>
        </ScrollView>
      )}
      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg
        py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image source={icons.arrow} className={"size-5 mr-1 mt-0.5"} />
        <Text className={"text-white font-semibold text-base"}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;
