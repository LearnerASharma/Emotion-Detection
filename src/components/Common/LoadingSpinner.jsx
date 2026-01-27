import React from 'react';

const LoadingSpinner = ({ message = 'Loading...', size = 40 }) => {
  return (
    <div className="loading-container" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      gap: '20px'
    }}>
      <div
        className="loading-spinner"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          border: '4px solid rgba(102, 126, 234, 0.2)',
          borderTopColor: '#667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
      {message && (
        <p className="loading-text" style={{
          color: '#6b7280',
          fontSize: '1rem'
        }}>
          {message}
        </p>
      )}

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;