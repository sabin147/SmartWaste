import { Stack } from "expo-router";
import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

function HomeButton() {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push("/")}>
      <Ionicons name="home-outline" size={24} color="black" />
    </Pressable>
  );
}

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "",
        headerLeft: () => <HomeButton />,
      }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="camera" options={{ title: "Camera" }} />
      <Stack.Screen name="history" options={{ title: "History" }} />
      <Stack.Screen name="result" options={{ title: "Result" }} />
    </Stack>
  );
}
