import { useState } from "react";
import { Alert } from "react-native";

const useGptApi = () => {
  const [gotAnswer, setGotAnswer] = useState(false);
  const [answer, setAnswer] = useState("");

  const sendPictureGPT = (base64: string) => {
    // const instructions =
    //   "You will be given a picture and you will describe it in detail.";
    const myPrompt = "Please describe the object in this image and how to recycle it.";

    const url = "https://api.openai.com/v1/chat/completions";
    const apiKey = process.env.EXPO_PUBLIC_GPT_API_KEY;
    if (!apiKey) {
      Alert.alert("Error", "API key is not set");
      console.error("API key is not set");
      return;
    }
    var bearer = "Bearer " + apiKey;
    var dataPackage = {
      method: "POST",
      headers: {
        Authorization: bearer,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // "gpt-3.5-turbo",
        messages: [
          // { role: "system", content: instructions },
          {
            role: "user",

            content: [
              {
                type: "text",
                text: myPrompt,
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/png;base64,${base64}`,
                },
              },
            ],
          },
        ],
        max_tokens: 128,
        temperature: 0.7,
      }),
    };

    fetch(url, dataPackage)
      .then((response) => response.json())
      .then((data) => {
        setGotAnswer(true);
        // For ChatGPT API, the answer is in data.choices[0].message.content
        setAnswer(data.choices[0].message.content);
        console.log("Answer: ", data.choices[0].message.content);
        Alert.alert(
          "Success",
          "Image sent successfully! " + data.choices[0].message.content
        );

        // You can update your UI or perform further actions here
      })
      .catch((error) => {
        console.log("Something bad happened " + error);
      });
  };
  return { sendPictureGPT, gotAnswer, answer };
};

export default useGptApi;
