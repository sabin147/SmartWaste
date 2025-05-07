import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ResultScreen() {
  const { answer } = useLocalSearchParams();
  console.log(answer);
  return (
    <View>
      <Text>Answer: {answer}</Text>
    </View>
  );
}
