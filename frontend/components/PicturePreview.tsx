import { View, Button } from "react-native";
import { Image } from "expo-image";

interface PicturePreviewProps {
  uri: string | null;
  setUri: (uri: string | null) => void;
  sendPicture: (uri: string) => void;
  sendPictureGPT: (uri: string) => void;
}

export default function PicturePreview({
  uri,
  setUri,
  sendPicture,
  sendPictureGPT,
}: PicturePreviewProps) {
  if (!uri) return null;

  return (
    <View>
      <Image
        source={{ uri: "data:image/jpg;base64," + uri }}
        contentFit="contain"
        style={{ width: 300, aspectRatio: 1 }}
      />
      <View style={{ paddingBottom: 20, marginTop: 20 }}>
        <Button onPress={() => setUri(null)} title="Take another picture" />
        <View style={{ height: 20 }} />
        <Button
          onPress={() => (uri ? sendPicture(uri) : "")}
          title="Send picture"
        />
        <View style={{ height: 20 }} />
        <Button
          onPress={() => (uri ? sendPictureGPT(uri) : "")}
          title="Send picture to GPT"
        />
      </View>
    </View>
  );
}
