import sys
import io

if hasattr(sys.stdout, 'buffer'):
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'buffer'):
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

from flask import Flask, request, jsonify
from flask_cors import CORS
from deepface import DeepFace
import cv2
import numpy as np



# ============================================================
# POTENTIA DEEPFACE SERVICE
# ============================================================

app = Flask(__name__)

CORS(app)


print("========================================")
print("     POTENTIA FACE SERVICE")
print("========================================")
print("DeepFace service starting...")


# ============================================================
# HOME
# ============================================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "status": "running",
        "service": "POTENTIA DeepFace Face Service"
    })


# ============================================================
# ANALYZE FACE
# ============================================================

@app.route("/analyze", methods=["POST"])
def analyze_face():

    try:

        # ----------------------------------------------------
        # CHECK IMAGE
        # ----------------------------------------------------

        if "image" not in request.files:

            return jsonify({
                "success": False,
                "error": "No image received"
            }), 400


        file = request.files["image"]


        # ----------------------------------------------------
        # READ IMAGE
        # ----------------------------------------------------

        image_bytes = file.read()


        if not image_bytes:

            return jsonify({
                "success": False,
                "error": "Empty image received"
            }), 400


        # ----------------------------------------------------
        # CONVERT IMAGE TO NUMPY ARRAY
        # ----------------------------------------------------

        np_array = np.frombuffer(
            image_bytes,
            np.uint8
        )


        # ----------------------------------------------------
        # DECODE IMAGE
        # ----------------------------------------------------

        frame = cv2.imdecode(
            np_array,
            cv2.IMREAD_COLOR
        )


        if frame is None:

            return jsonify({
                "success": False,
                "error": "Unable to decode image"
            }), 400


        # ----------------------------------------------------
        # DEEPFACE ANALYSIS
        # ----------------------------------------------------

        predictions = DeepFace.analyze(

            frame,

            actions=[
                "emotion"
            ],

            enforce_detection=False

        )


        # ----------------------------------------------------
        # GET FIRST FACE RESULT
        # ----------------------------------------------------

        if isinstance(predictions, list):
            if len(predictions) == 0:
                return jsonify({
                    "success": False,
                    "error": "No face detected in the frame"
                }), 400
            result = predictions[0]
        else:
            result = predictions


        # ----------------------------------------------------
        # DOMINANT EMOTION
        # ----------------------------------------------------

        dominant_emotion = str(
            result["dominant_emotion"]
        )


        # ----------------------------------------------------
        # EMOTION SCORES
        # ----------------------------------------------------

        raw_emotions = result.get(
            "emotion",
            {}
        )


        # ====================================================
        # IMPORTANT FIX
        #
        # Convert NumPy float32 values into normal Python
        # float values so Flask can convert them to JSON.
        # ====================================================

        emotions = {}

        for emotion, score in raw_emotions.items():

            emotions[str(emotion)] = float(score)


        # ----------------------------------------------------
        # DEBUG
        # ----------------------------------------------------

        print(
            "Emotion:",
            dominant_emotion.title()
        )

        print(
            "Scores:",
            emotions
        )


        # ----------------------------------------------------
        # RETURN JSON
        # ----------------------------------------------------

        return jsonify({

            "success": True,

            "emotion": dominant_emotion,

            "emotions": emotions

        })


    # ========================================================
    # ERROR HANDLING
    # ========================================================

    except Exception as e:

        print(
            "Face analysis error:",
            str(e)
        )


        return jsonify({

            "success": False,

            "error": str(e)

        }), 500


# ============================================================
# SNAP FROM HARDWARE CAMERA & ANALYZE
# ============================================================

@app.route("/camera-snap", methods=["GET", "POST"])
def camera_snap():
    cap = None
    try:
        cap = cv2.VideoCapture(0)
        if not cap.isOpened():
            return jsonify({
                "success": False,
                "error": "Webcam hardware device could not be opened (ensure camera is connected)"
            }), 400

        # Discard first few frames to allow sensor auto-exposure
        for _ in range(3):
            cap.read()

        ret, frame = cap.read()
        cap.release()
        cap = None

        if not ret or frame is None:
            return jsonify({
                "success": False,
                "error": "Failed to read frame from webcam"
            }), 400

        ret2, buffer = cv2.imencode(".jpg", frame)
        import base64
        base64_img = base64.b64encode(buffer).decode("utf-8") if ret2 else None

        predictions = DeepFace.analyze(
            frame,
            actions=["emotion"],
            enforce_detection=False
        )

        if isinstance(predictions, list):
            if len(predictions) == 0:
                return jsonify({
                    "success": False,
                    "error": "No face detected in webcam snapshot"
                }), 400
            result = predictions[0]
        else:
            result = predictions
        dominant_emotion = str(result["dominant_emotion"])
        raw_emotions = result.get("emotion", {})
        emotions = {str(k): float(v) for k, v in raw_emotions.items()}

        return jsonify({
            "success": True,
            "emotion": dominant_emotion,
            "emotions": emotions,
            "preview": f"data:image/jpeg;base64,{base64_img}" if base64_img else None
        })

    except Exception as e:
        if cap is not None:
            try:
                cap.release()
            except Exception:
                pass
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ============================================================
# START SERVER
# ============================================================

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5001))

    print("========================================")
    print("POTENTIA Face Service running")
    print(f"URL: http://127.0.0.1:{port}")
    print("========================================")

    app.run(
        host="127.0.0.1",
        port=port,
        debug=False
    )