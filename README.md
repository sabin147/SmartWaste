# SmartWaste

SmartWaste is a mobile waste-classification prototype. Use the Expo app to take a photo or choose one from your library, send it to the backend for an AI-generated classification and recycling guidance, and browse previous classifications.

> **Prototype notice:** AI classifications and recycling suggestions are informational and may be incorrect. Confirm local recycling rules before disposing of an item. The app currently sends photos to the backend, which forwards them to OpenAI's API.

## Features

- Capture a photo with the device camera or choose an existing image.
- Classify an image with OpenAI's `gpt-4o-mini` vision-capable chat endpoint.
- Display the predicted category, confidence value, and generated description.
- Store GPT classification results and image files locally on the backend.
- Browse and refresh classification history.
- Provide separate upload and mock-classification endpoints for development.

## How it works

1. The Expo app captures or selects an image.
2. The app posts the image as multipart form data to `POST /api/gpt`.
3. The Express backend sends the image and a classification prompt to OpenAI using the `GPT_API_KEY`.
4. The backend saves the image under `backend/uploads/`, stores the classification in SQLite, and returns the result and an image URL.
5. The app displays the result. The history screen retrieves saved records from `GET /api/history`.

The app's classification flow uses `/api/gpt`. The separate `POST /api/classify` route is currently a **mock**: it assigns a random category and confidence, and does not save a history record. Do not treat that endpoint as an AI prediction.

## Project structure

```text
.
├── backend/
│   ├── index.js                 # Express server and route registration
│   ├── db.js                    # SQLite connection and waste_items table
│   ├── multerConfig.js          # Image upload validation and storage
│   ├── routes/
│   │   ├── gptRoutes.js         # OpenAI classification and persistence
│   │   ├── historyRoutes.js     # Saved classification history
│   │   ├── classifyRoutes.js    # Mock classification
│   │   └── uploadRoutes.js      # Basic image upload
│   └── tests/                   # Backend test files and image fixtures
├── database/
│   └── db.js                    # Separate database helper
└── frontend/
    ├── app/                     # Expo Router screens
    ├── components/              # Camera and image preview components
    ├── hooks/                   # Camera and API logic
    └── styles/
```

## Requirements

- Node.js and npm
- An OpenAI API key for the GPT classification flow
- Expo Go or an Android/iOS development environment for running the mobile app

## Setup

### 1. Configure and run the backend

```bash
cd backend
npm ci
cp .env.exemple .env
```

Add your OpenAI API key to `backend/.env`:

```dotenv
GPT_API_KEY=your_openai_api_key
```

Create the upload directory and start the server from the `backend` directory:

```bash
mkdir -p uploads
node index.js
```

The server listens on port `5001`. Starting it from `backend/` also ensures the SQLite file (`waste.db`) is created there. Keep `.env`, `waste.db`, and uploaded images private; they are local runtime data and should not be committed.

### 2. Point the mobile app at the backend

The backend address is currently hard-coded as `http://192.168.1.113:5001` in:

- `frontend/hooks/useSendGptApi.tsx` (classification requests)
- `frontend/app/history.tsx` (history requests)

Replace `192.168.1.113` in both files with the backend machine's IP address reachable from the device or simulator. For a physical phone, the phone and computer usually need to be on the same network. `localhost` on a phone refers to the phone itself, not the computer running the backend.

### 3. Start the Expo app

In another terminal:

```bash
cd frontend
npm ci
npx expo start
```

Use the Expo CLI prompts to open the app in Expo Go, an emulator, or a simulator. Camera access is requested when opening the camera screen; grant permission to take photos. You can also select an image from the device library.

## Using the app

1. Choose **Classify Waste** on the home screen.
2. Grant camera permission if prompted.
3. Take a picture, or tap the gallery control to select an image.
4. Review the image and choose **Send picture**.
5. View the returned category, confidence, and recycling information on the result screen.
6. Choose **View History** to revisit saved classifications. Pull down to refresh the list.

## Backend API

All routes are served from `http://<backend-host>:5001`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/gpt` | Classify an image with OpenAI and save the image and result. Expects multipart form data with an `image` field. |
| `GET` | `/api/history` | Return saved GPT classifications, newest first, with an `image_url` for each record. |
| `POST` | `/api/classify` | Return a randomly generated mock category and confidence. Expects an `image` field. |
| `POST` | `/api/upload` | Save an image and return its path, size, and MIME type. Expects an `image` field. |
| `GET` | `/uploads/<filename>` | Serve a saved image. |

The GPT endpoint returns JSON in this general shape:

```json
{
  "answer": "Recycling guidance and item details",
  "category": "plastic",
  "confidence": 0.85,
  "image_url": "http://<backend-host>:5001/uploads/<filename>"
}
```

Uploaded images for `/api/upload` and `/api/classify` are limited to JPG/JPEG/PNG files up to 5 MB. The GPT route accepts an image in memory and saves it to `backend/uploads/` for the history feature.

## Data and privacy

The backend stores GPT classifications in a local SQLite database named `waste.db`, with the table `waste_items`. The database is created relative to the backend process's current working directory. Image files are stored in `backend/uploads/` when the server is started from `backend/`.

Classification images are transmitted to OpenAI for processing. Do not submit images containing sensitive or personal information unless you are comfortable with that data being sent to the configured API provider. The project does not currently include user accounts, access controls, or a deployment-ready data-retention policy.

## Tests

Backend test scripts are defined in `backend/package.json`:

```bash
cd backend
npm test -- --runInBand
npm run test:unit -- --runInBand
```

The checked-in tests currently need maintenance before they can be relied on: they import `backend/app.js`, which is not present in the project, and the upload test references `image.png` while the tracked fixture is named `img.png`. The integration and end-to-end scripts also refer to test directories that are not currently present.

## Current limitations

- The GPT prompt requests one of `plastic`, `paper`, `metal`, `glass`, `organic`, or `unknown`; results are generated text, not a validated waste-management decision.
- Confidence is parsed from the model's response text, so the value and formatting are not guaranteed.
- The mock `/api/classify` endpoint chooses a random category and is not connected to the app's primary flow.
- The backend URL is hard-coded in two frontend files and must be adjusted for the network where the app runs.
- The backend currently enables permissive CORS and has no authentication; it is intended for local development, not direct public deployment.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
