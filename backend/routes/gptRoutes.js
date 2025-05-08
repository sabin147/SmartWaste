const express = require("express");
const axios = require("axios");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const db = require("../db");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("image"), async (req, res) => {
  const sendPictureGPT = async (base64) => {
    const myPrompt =
      "Please classify the object in this image with ['plastic', 'paper', 'metal', 'glass', 'organic', 'unknown']. Please state the category and the confidence level first, and then the answer. For example: 'plastic, 0.85, [details and how to recycle it]'.";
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
      const classification = response.data.choices[0].message.content;
      const imagePath = path.join(
        __dirname,
        "../uploads",
        `${Date.now()}_${req.file.originalname}`
      );
      fs.writeFileSync(imagePath, req.file.buffer);
      console.log("Image saved to:", imagePath);
      const category = classification.split(", ")[0];

      const confidence = parseFloat(classification.split(", ")[1]);
      const classificationR = classification.split(", ").slice(2).join(", ");
      db.run(
        "INSERT INTO waste_items (image_path, classification_result, confidence, category) VALUES (?, ?, ?, ?)",
        [imagePath, classificationR, confidence, category],
        function (err) {
          if (err) {
            console.error("Database error:", err);
          }
          console.log(`Classification saved with ID: ${this.lastID}`);
        }
      );
      const filename = path.basename(imagePath);

      return res.status(200).json({
        answer: classificationR,
        category: category,
        confidence: confidence,
        image_url: `${req.protocol}://${req.get("host")}/uploads/${filename}`,
      });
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
