import React, { useRef, useState, useCallback } from 'react';
import { Camera, X } from 'lucide-react';

const WebcamCapture = ({ onCapture }) => {
  const videoRef = useRef(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);

  const startWebcam = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
        setError(null);
      }
    } catch (err) {
      setError('Unable to access webcam. Please check permissions.');
      console.error('Webcam error:', err);
    }
  }, []);

  const stopWebcam = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsStreaming(false);
    }
  }, []);

  const captureImage = useCallback(() => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0);
      
      canvas.toBlob((blob) => {
        const file = new File([blob], 'webcam-capture.jpg', { type: 'image/jpeg' });
        onCapture(file);
        stopWebcam();
      }, 'image/jpeg');
    }
  }, [onCapture, stopWebcam]);

  return (
    <div className="webcam-capture-container">
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Webcam Capture</h3>
        </div>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <div style={{ position: 'relative' }}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{
              width: '100%',
              maxHeight: '400px',
              borderRadius: '12px',
              background: '#000',
              display: isStreaming ? 'block' : 'none'
            }}
          />

          {!isStreaming && (
            <div
              style={{
                padding: '80px 20px',
                textAlign: 'center',
                background: '#f3f4f6',
                borderRadius: '12px'
              }}
            >
              <Camera size={64} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
              <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
                Click button below to start webcam
              </p>
            </div>
          )}
        </div>

        <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          {!isStreaming ? (
            <button className="btn btn-primary" onClick={startWebcam}>
              <Camera size={20} />
              Start Webcam
            </button>
          ) : (
            <>
              <button className="btn btn-success" onClick={captureImage}>
                <Camera size={20} />
                Capture Photo
              </button>
              <button className="btn btn-danger" onClick={stopWebcam}>
                <X size={20} />
                Stop
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WebcamCapture;