import React, { useRef } from 'react';
import { Upload, Mic } from 'lucide-react';

const AudioUpload = ({ onAudioSelect, audioName, loading }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      onAudioSelect(file);
    }
  };

  return (
    <div className="audio-upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div
        onClick={() => !loading && fileInputRef.current.click()}
        style={{
          border: '2px dashed #d1d5db',
          borderRadius: '12px',
          padding: '60px 20px',
          textAlign: 'center',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s',
          opacity: loading ? 0.6 : 1
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.currentTarget.style.borderColor = '#667eea';
            e.currentTarget.style.background = '#f9fafb';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#d1d5db';
          e.currentTarget.style.background = 'transparent';
        }}
      >
        {audioName ? (
          <>
            <Mic size={48} color="#667eea" style={{ margin: '0 auto 20px' }} />
            <p style={{ 
              color: '#667eea', 
              fontSize: '1.1rem', 
              marginBottom: '10px', 
              fontWeight: '600' 
            }}>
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

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button
          className="btn btn-primary"
          onClick={() => fileInputRef.current.click()}
          disabled={loading}
        >
          <Upload size={20} />
          {audioName ? 'Choose Different Audio' : 'Upload Audio File'}
        </button>
      </div>
    </div>
  );
};

export default AudioUpload;