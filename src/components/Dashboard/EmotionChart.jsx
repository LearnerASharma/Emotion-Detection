import React from 'react';

const EmotionChart = ({ emotionData }) => {
  if (!emotionData || emotionData.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Emotion Distribution</h3>
        </div>
        <div style={{ 
          textAlign: 'center', 
          padding: '60px 20px', 
          color: '#9ca3af' 
        }}>
          <p>No emotion data available yet.</p>
          <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
            Start analyzing to see statistics!
          </p>
        </div>
      </div>
    );
  }

  const total = emotionData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Emotion Distribution</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {emotionData.map((item, index) => {
          const percentage = ((item.count / total) * 100).toFixed(1);
          const emotionName = item._id || 'Unknown';
          
          const colors = {
            happy: '#10b981',
            joy: '#10b981',
            sad: '#3b82f6',
            angry: '#ef4444',
            fear: '#8b5cf6',
            surprise: '#f59e0b',
            neutral: '#6b7280',
          };
          
          const color = colors[emotionName.toLowerCase()] || '#667eea';

          return (
            <div key={index}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: '10px',
                alignItems: 'center'
              }}>
                <span style={{ 
                  fontWeight: '600', 
                  textTransform: 'capitalize',
                  fontSize: '1rem',
                  color: '#1f2937'
                }}>
                  {emotionName}
                </span>
                <span style={{ 
                  color: '#6b7280',
                  fontSize: '0.95rem',
                  fontWeight: '500'
                }}>
                  {item.count} ({percentage}%)
                </span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '12px', 
                background: '#e5e7eb', 
                borderRadius: '6px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${percentage}%`, 
                  height: '100%', 
                  background: color,
                  transition: 'width 0.5s ease',
                  borderRadius: '6px'
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EmotionChart;