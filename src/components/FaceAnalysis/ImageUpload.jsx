import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

const ImageUpload = ({ onImageSelect, preview, loading }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  return (
    <div className="image-upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {preview ? (
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <img
            src={preview}
            alt="Preview"
            style={{
              maxWidth: '100%',
              maxHeight: '400px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}
          />
        </div>
      ) : (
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
          <Upload size={48} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
          <p style={{ color: '#6b7280', fontSize: '1.1rem', marginBottom: '10px' }}>
            Click to upload or drag and drop
          </p>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
            PNG, JPG, JPEG up to 10MB
          </p>
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button
          className="btn btn-primary"
          onClick={() => fileInputRef.current.click()}
          disabled={loading}
        >
          <Upload size={20} />
          {preview ? 'Choose Different Image' : 'Upload Image'}
        </button>
      </div>
    </div>
  );
};

export default ImageUpload;