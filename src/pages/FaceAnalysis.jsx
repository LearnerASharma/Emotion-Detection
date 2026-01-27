import React, { useRef, useState, useEffect } from "react";

const FaceAnalysis = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
      } catch (err) {
        setError("Unable to access webcam. Allow camera access.");
      }
    }
    startCamera();
  }, []);

  return (
    <div style={{ textAlign: "center", paddingTop: "50px" }}>
      <h1>Live Webcam Test</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <video
        ref={videoRef}
        width="640"
        height="480"
        autoPlay
        muted
        playsInline
        style={{ borderRadius: "12px", border: "2px solid #667eea" }}
      />
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <p>Webcam should appear above if permissions are allowed</p>
    </div>
  );
};

export default FaceAnalysis;
