import React, { useState, useRef } from 'react';
import { analyzeSpeech } from '../services/api';
import { Upload, Mic, AlertCircle } from 'lucide-react';
import EmotionResult from '../components/Common/EmotionResult';

const SpeechAnalysis = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [audioName, setAudioName] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('audio/')) {
      setError('Please select a valid audio file');
      return;
    }

    setAudioName(file.name);

    // Analyze
    setLoading(true);
    setError(null);

    try {
      const response = await analyzeSpeech(file);
      setResult(response.result);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze audio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Speech Emotion Analysis</h1>
      <p className="page-subtitle">
        Upload an audio file to detect emotions from speech patterns
      </p>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Upload Audio</h2>
        </div>

        <div style={{ textAlign: 'center' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />

          <div
            style={{
              border: '2px dashed #d1d5db',
              borderRadius: '12px',
              padding: '60px 20px',
              marginBottom: '20px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onClick={() => fileInputRef.current.click()}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.background = '#f9fafb';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#d1d5db';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            {audioName ? (
              <>
                <Mic size={48} color="#667eea" style={{ margin: '0 auto 20px' }} />
                <p style={{ color: '#667eea', fontSize: '1.1rem', marginBottom: '10px', fontWeight: '600' }}>
                  {audioName}
                </p>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                  Click to select a different file
                </p>
              </>
            ) : (
              <>
                <Upload size={48} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
                <p style={{ color: '#6b7280', fontSize: '1.1rem', marginBottom: '10px' }}>
                  Click to upload an audio file
                </p>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                  WAV, MP3, M4A up to 20MB
                </p>
              </>
            )}
          </div>

          {error && (
            <div className="error-message">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            onClick={() => fileInputRef.current.click()}
            disabled={loading}
          >
            <Upload size={20} />
            {audioName ? 'Choose Different Audio' : 'Upload Audio File'}
          </button>

          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Analyzing speech emotions...</p>
            </div>
          )}
        </div>
      </div>

      {result && (
        <EmotionResult 
          result={result}
          type="speech"
          audioName={audioName}
        />
      )}
    </div>
  );
};

export default SpeechAnalysis;