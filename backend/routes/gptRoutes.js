const express = require("express");
const axios = require("axios");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const db = require("../db");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // Use memory storage for quick conversion

router.post("/", upload.single("image"), async (req, res) => {
  const sendPictureGPT = async (base64) => {
    const myPrompt =
      "Please classify the object in this image with ['plastic', 'paper', 'metal', 'glass', 'organic'].";
    const apiKey = process.env.GPT_API_KEY;

    if (!apiKey) {
      console.error("API key is not set");
      return res.status(500).json({ error: "API key is not set" });
    }

    try {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-4o-mini",
          messages: [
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
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log("GPT API response:", response.data);
      const classification = response.data.choices[0].message.content;
      const imagePath = path.join(
        __dirname,
        "../uploads",
        `${Date.now()}_${req.file.originalname}`
      );
      fs.writeFileSync(imagePath, req.file.buffer);
      console.log("Image saved to:", imagePath);

      db.run(
        "INSERT INTO waste_items (image_path, classification_result, confidence, category) VALUES (?, ?, ?, ?)",
        [
          imagePath,
          classification,
          0,
          "unknown", // Placeholder for confidence and category
        ],
        function (err) {
          if (err) {
            console.error("Database error:", err);
          }
          console.log(`Classification saved with ID: ${this.lastID}`);
        }
      );
      return res
        .status(200)
        .json({ answer: response.data.choices[0].message.content });
    } catch (error) {
      console.error(
        "Error from GPT API:",
        error.response?.data || error.message
      );
      return res.status(500).json({
        error: "Error from GPT API",
        details: error.response?.data || error.message,
      });
    }
  };

  if (!req.file) {
    return res.status(400).json({ error: "Image file is required" });
  }

  console.log("Received image file:", req.file.originalname);
  const base64 = req.file.buffer.toString("base64");
  console.log("Base64 data length:", base64.length);

  await sendPictureGPT(base64);
});

module.exports = router;
