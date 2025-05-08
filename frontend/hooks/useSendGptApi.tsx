const useGptApi = () => {
  const sendPictureGPT = async (uri: string): Promise<string | null> => {
    const url = "http://192.168.1.113:5001";
    const apiUrl = url + "/api/gpt";
    const formData = new FormData();
    formData.append("image", {
      uri,
      name: "photo.jpg",
      type: "image/jpeg",
    } as any);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      const data = await response.json();
      if (response.status != 200) {
        console.error(data);
        return null;
      }
      console.log("Data: ", data);
      return data ?? null;
    } catch (error) {
      console.log("Something bad happened: ", error);
      return null;
    }
  };
  return { sendPictureGPT };
};

export default useGptApi;
