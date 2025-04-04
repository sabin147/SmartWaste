import { useState } from "react";
import { Alert } from "react-native";

const useSendPicture = () => {
  const [loading, setLoading] = useState(false);
  const url = "http://192.168.75.140:3000";
  const apiUrl = url + "/api/upload";

  const sendPicture = async (base64Image: string) => {
    // console.log("Sending image:", base64Image);
    if (!base64Image) {
      Alert.alert("Error", "No image selected");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64Image }),
      });

      if (response.ok) {
        Alert.alert("Success", "Image sent successfully!");
      } else {
        Alert.alert("Error", "Failed to send image");
        console.error("Error response:", response);
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return { sendPicture, loading };
};

export default useSendPicture;
