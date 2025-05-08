import { View, Text, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function ResultScreen() {
  const { answer } = useLocalSearchParams();

  let parsedAnswer: any = null;

  try {
    parsedAnswer = JSON.parse(answer);
  } catch (e) {
    console.error("Failed to parse answer:", e);
  }

  if (!parsedAnswer) {
    return (
      <View>
        <Text>Error: Could not get answer</Text>
      </View>
    );
  }
  console.log("Parsed answer:", parsedAnswer);
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        height: "100%",
      }}
    >
      <Image
        source={{ uri: parsedAnswer.image_url }}
        style={{
          width: "80%",
          height: 200,
          borderRadius: 10,
          marginTop: 20,
        }}
        resizeMode="center"
      />
      <View style={{ padding: 20 }}>
        <Text>Category: {parsedAnswer.category}</Text>
        <Text>Confidence: {parsedAnswer.confidence}</Text>
        <Text>Description: {parsedAnswer.answer}</Text>
      </View>
    </View>
  );
}
