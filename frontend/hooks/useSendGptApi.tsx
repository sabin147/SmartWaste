import { useState } from "react";
import { Alert } from "react-native";
import * as ImageManipulator from "expo-image-manipulator";

const useGptApi = () => {
  const [gotAnswer, setGotAnswer] = useState(false);
  const [answer, setAnswer] = useState("");

  const sendPictureGPT = async (uri: string) => {
    const url = "http://192.168.75.140:5001";
    const apiUrl = url + "/api/gpt";
    const formData = new FormData();
    formData.append("image", {
      uri: uri,
      name: "photo.jpg",
      type: "image/jpeg",
    } as any);
    var dataPackage = {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
      },
      body: formData,
    };

    fetch(apiUrl, dataPackage)
      .then((response) => response.json())
      .then((data) => {
        setGotAnswer(true);
        console.log("Data: ", data);
        setAnswer(data.answer);
        Alert.alert("Answer", data.answer);
        // You can update your UI or perform further actions here
      })
      .catch((error) => {
        console.log("Something bad happened " + error);
      });
  };
  return { sendPictureGPT, gotAnswer, answer };
};

export default useGptApi;
