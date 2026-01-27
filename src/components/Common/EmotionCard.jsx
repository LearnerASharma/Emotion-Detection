import React from 'react';
import { getEmotionColor } from '../../utils/emotionColors';

const EmotionCard = ({ emotion, score }) => {
  const color = getEmotionColor(emotion);

  return (
    <div
      className="emotion-card"
      style={{
        padding: '20px',
        borderRadius: '10px',
        background: `${color}15`,
        border: `2px solid ${color}30`,
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = `0 10px 20px ${color}30`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '12px'
      }}>
        <span style={{
          textTransform: 'capitalize',
          fontWeight: '600',
          color: '#1f2937',
          fontSize: '1.1rem'
        }}>
          {emotion}
        </span>
        <span style={{
          fontWeight: '700',
          color: color,
          fontSize: '1.3rem'
        }}>
          {typeof score === 'number' ? score.toFixed(1) : score}%
        </span>
      </div>

      <div style={{
        width: '100%',
        height: '8px',
        background: '#e5e7eb',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${score}%`,
          height: '100%',
          background: color,
          borderRadius: '4px',
          transition: 'width 0.5s ease'
        }} />
      </div>
    </div>
  );
};

export default EmotionCard;