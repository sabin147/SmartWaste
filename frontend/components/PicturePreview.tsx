import { View, Button } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import useGptApi from "../hooks/useSendGptApi";

interface PicturePreviewProps {
  uri: string | null;
  setUri: (uri: string | null) => void;
}

export default function PicturePreview({ uri, setUri }: PicturePreviewProps) {
  if (!uri) return null;
  const router = useRouter();
  const { sendPictureGPT } = useGptApi();

  const handleSend = async (uri: string) => {
    try {
      const answer = await sendPictureGPT(uri);
      if (answer) {
        router.push({
          pathname: "/result",
          params: { answer: JSON.stringify(answer) },
        });
      }
    } catch (error) {
      console.error("Failed to send picture to GPT:", error);
    }
  };

  return (
    <View>
      <Image
        source={{ uri: uri }}
        contentFit="contain"
        style={{ width: 300, aspectRatio: 1 }}
      />
      <View style={{ paddingBottom: 20, marginTop: 20 }}>
        <Button onPress={() => setUri(null)} title="Take another picture" />
        <View style={{ height: 20 }} />

        <View style={{ height: 20 }} />
        <Button
          onPress={() => (uri ? handleSend(uri) : "")}
          title="Send picture"
        />
      </View>
    </View>
  );
}
