from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_pymongo import PyMongo
from dotenv import load_dotenv
import os
from datetime import datetime
from services.face_emotion import FaceEmotionAnalyzer
import base64
import cv2
import numpy as np

load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB setup
app.config["MONGO_URI"] = os.getenv("MONGODB_URI", "mongodb://localhost:27017/emotion_detection")
mongo = PyMongo(app)

# Initialize face analyzer
face_analyzer = FaceEmotionAnalyzer()

@app.route('/')
def home():
    return jsonify({"message": "Emotion Detection API", "version": "1.0.0"})

# Analyze face from browser webcam
@app.route('/api/analyze/face', methods=['POST'])
def analyze_face():
    try:
        data = request.json
        img_data = data.get('image', None)
        if not img_data:
            return jsonify({"error": "Image data is required"}), 400

        # Convert base64 string to OpenCV image
        img_bytes = base64.b64decode(img_data.split(',')[1])
        nparr = np.frombuffer(img_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # Convert to PIL image to pass to your existing FaceEmotionAnalyzer
        from PIL import Image
        from io import BytesIO
        pil_img = Image.open(BytesIO(cv2.imencode('.jpg', img)[1].tobytes()))

        result = face_analyzer.analyze(pil_img)

        # Save to DB
        analysis = {
            "type": "face",
            "result": result,
            "timestamp": datetime.utcnow()
        }
        mongo.db.analyses.insert_one(analysis)

        return jsonify({"success": True, "result": result})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
