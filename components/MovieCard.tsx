import { Image, Text, TouchableOpacity, View } from "react-native";
import { Movie } from "@/services/types";
import { Link } from "expo-router";
import { icons } from "@/assets/constants/icons";

type MovieCardProps = {
  movieData: Movie;
};

const MovieCard = (props: MovieCardProps) => {
  const { movieData } = props;

  return (
    <Link href={`/movies/${movieData.id}`} asChild>
      <TouchableOpacity className={"w-[30%]"}>
        <Image
          source={{
            uri:
              movieData.poster?.previewUrl ||
              "https://placehold.co/600x400/1a1a1a/fffffff.png",
          }}
          className={"w-full h-52 rounded-lg"}
          resizeMode="cover"
        />
        <Text className={"text-white text-sm font-bold mt-2"} numberOfLines={1}>
          {movieData.name || movieData.alternativeName}
        </Text>
        <View className={"flex-row items-center justify-between"}>
          <View className={"flex-row items-center justify-start gap-x-1"}>
            <Image
              source={icons.star}
              className={"size-4"}
              tintColor={"#ffe010"}
            />
            <Text className={"text-white text-xs font-bold"}>
              {movieData.rating.imdb}
            </Text>
          </View>
          <Text className={"text-light-200 text-xs font-bold"}>
            {movieData.year}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
