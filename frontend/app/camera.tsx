import { useCameraPermissions } from "expo-camera";
import { Button, Text, View } from "react-native";
import CameraComponent from "../components/CameraComponent";
import PicturePreview from "../components/PicturePreview";
import useCameraLogic from "../hooks/useCamera";
import styles from "../styles/styles";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const {
    ref,
    uri,
    setUri,
    facing,
    takePicture,
    toggleFacing,
    pickImage,
    sendPicture,
    sendPictureGPT,
  } = useCameraLogic();

  if (!permission) {
    return null;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>
          We need your permission to use the camera
        </Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {uri ? (
        <PicturePreview
          uri={uri}
          setUri={setUri}
          sendPicture={sendPicture}
          sendPictureGPT={sendPictureGPT}
        />
      ) : (
        <CameraComponent
          ref={ref} // Pass ref to CameraComponent
          facing={facing}
          takePicture={takePicture}
          toggleFacing={toggleFacing}
          pickImage={pickImage}
        />
      )}
    </View>
  );
}
