import React, { useState, useRef } from 'react';
import { Mic, Square, Play, Trash2 } from 'lucide-react';

const AudioRecorder = ({ onRecordingComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        
        const file = new File([blob], 'recording.wav', { type: 'audio/wav' });
        onRecordingComplete(file);

        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Unable to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const clearRecording = () => {
    setAudioURL(null);
    setRecordingTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="audio-recorder-container">
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Record Audio</h3>
        </div>

        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          {isRecording && (
            <div style={{ marginBottom: '30px' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: '#ef4444',
                margin: '0 auto 20px',
                animation: 'pulse 1.5s ease-in-out infinite',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Mic size={48} color="white" />
              </div>
              <p style={{ fontSize: '2rem', fontWeight: '700', color: '#ef4444' }}>
                {formatTime(recordingTime)}
              </p>
              <p style={{ color: '#6b7280', marginTop: '10px' }}>Recording...</p>
            </div>
          )}

          {audioURL && !isRecording && (
            <div style={{ marginBottom: '30px' }}>
              <audio controls src={audioURL} style={{ width: '100%', marginBottom: '20px' }} />
              <p style={{ color: '#10b981', fontWeight: '600' }}>
                ✓ Recording saved ({formatTime(recordingTime)})
              </p>
            </div>
          )}

          {!isRecording && !audioURL && (
            <div style={{ marginBottom: '30px' }}>
              <Mic size={64} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
              <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
                Click below to start recording
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {!isRecording && !audioURL && (
              <button className="btn btn-danger" onClick={startRecording}>
                <Mic size={20} />
                Start Recording
              </button>
            )}

            {isRecording && (
              <button className="btn btn-danger" onClick={stopRecording}>
                <Square size={20} />
                Stop Recording
              </button>
            )}

            {audioURL && !isRecording && (
              <>
                <button className="btn btn-primary" onClick={startRecording}>
                  <Mic size={20} />
                  Record Again
                </button>
                <button className="btn btn-secondary" onClick={clearRecording}>
                  <Trash2 size={20} />
                  Clear
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
      `}</style>
    </div>
  );
};

export default AudioRecorder;