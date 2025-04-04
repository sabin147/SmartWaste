import { useState, useRef } from "react";
import { CameraType, CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import useSendPicture from "../hooks/useSendPicture";
import useGptApi from "../hooks/useGptApi";

export default function useCameraLogic() {
  const ref = useRef<CameraView>(null); // Define ref here
  const [uri, setUri] = useState<string | null>(null);
  const [facing, setFacing] = useState<CameraType>("back");
  const { sendPicture, loading } = useSendPicture();
  const { sendPictureGPT, gotAnswer, answer } = useGptApi();

  const takePicture = async () => {
    if (ref.current) {
      const photo = await ref.current.takePictureAsync({
        base64: true,
        quality: 0.25,
      });
      setUri(photo?.base64 ?? null);
    }
  };

  const toggleFacing = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setUri(result.assets[0].uri);
    }
  };

  return {
    ref,
    uri,
    setUri,
    facing,
    takePicture,
    toggleFacing,
    pickImage,
    sendPicture,
    sendPictureGPT,
    gotAnswer,
    answer,
    loading,
  };
}
