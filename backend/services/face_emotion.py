import cv2
import numpy as np
from PIL import Image
import io
import tensorflow as tf
from tensorflow.keras.models import load_model

class FaceEmotionAnalyzer:
    def __init__(self):
        try:
            # Load face detection model
            self.face_cascade = cv2.CascadeClassifier(
                cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
            )

            # Load trained emotion model (FER2013 CNN)
            self.model = load_model("models/emotion_model.h5")

            self.emotions = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral']

            print("✅ Real Face Emotion Analyzer Loaded")

        except Exception as e:
            print("❌ Error loading emotion model:", e)
            self.model = None
            self.face_cascade = None

    def analyze(self, image_file):
        try:
            image_bytes = image_file.read()
            image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
            img_array = np.array(image)

            gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
            faces = self.face_cascade.detectMultiScale(gray, 1.3, 5)

            if len(faces) == 0:
                return {"error": "No face detected", "faces_detected": 0}

            results = []

            for (x, y, w, h) in faces:
                roi_gray = gray[y:y+h, x:x+w]
                roi_gray = cv2.resize(roi_gray, (48, 48))
                roi_gray = roi_gray / 255.0
                roi_gray = roi_gray.reshape(1, 48, 48, 1)

                preds = self.model.predict(roi_gray)[0]
                emotion_idx = np.argmax(preds)
                confidence = float(preds[emotion_idx])

                emotions_dict = {self.emotions[i]: round(float(preds[i]) * 100, 2) for i in range(7)}

                results.append({
                    "bbox": [int(x), int(y), int(w), int(h)],
                    "dominant_emotion": self.emotions[emotion_idx],
                    "confidence": round(confidence * 100, 2),
                    "emotions": emotions_dict
                })

            dominant = results[0]["dominant_emotion"]

            return {
                "faces_detected": len(faces),
                "dominant_emotion": dominant,
                "confidence": results[0]["confidence"],
                "all_faces": results,
                "image_size": {
                    "width": img_array.shape[1],
                    "height": img_array.shape[0]
                }
            }

        except Exception as e:
            return {"error": str(e), "faces_detected": 0}
