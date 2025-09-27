import { Image, TextInput, View } from "react-native";
import { icons } from "@/assets/constants/icons";

type SearchBarProps = {
  placeholder?: string;
  onPress?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
};

const SearchBar = (props: SearchBarProps) => {
  return (
    <View
      className={"flex-row items-center bg-dark-200 rounded-full px-5 py-4"}
    >
      <Image
        source={icons.search}
        className={"size-5"}
        resizeMode={"contain"}
        tintColor={"#AB8BFF"}
      />
      <TextInput
        onPress={props.onPress}
        placeholder={props.placeholder || "Search..."}
        value={props.value}
        onChangeText={props.onChangeText}
        placeholderTextColor={"#AB8BFF"}
        className={"flex-1 ml-2 text-white"}
      />
    </View>
  );
};

export default SearchBar;
