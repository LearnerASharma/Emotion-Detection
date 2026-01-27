import React from 'react';
import { Smile, Frown, Meh, Angry, Heart, Zap } from 'lucide-react';

const EmotionResult = ({ result, type, inputText, preview, audioName }) => {
  const getEmotionIcon = (emotion) => {
    const icons = {
      happy: <Smile size={32} />,
      joy: <Smile size={32} />,
      sad: <Frown size={32} />,
      sadness: <Frown size={32} />,
      neutral: <Meh size={32} />,
      calm: <Meh size={32} />,
      angry: <Angry size={32} />,
      anger: <Angry size={32} />,
      love: <Heart size={32} />,
      surprise: <Zap size={32} />,
      surprised: <Zap size={32} />,
    };
    return icons[emotion.toLowerCase()] || <Meh size={32} />;
  };

  const getEmotionColor = (emotion) => {
    const colors = {
      happy: '#10b981',
      joy: '#10b981',
      sad: '#3b82f6',
      sadness: '#3b82f6',
      neutral: '#6b7280',
      calm: '#6b7280',
      angry: '#ef4444',
      anger: '#ef4444',
      love: '#ec4899',
      surprise: '#f59e0b',
      surprised: '#f59e0b',
      fear: '#8b5cf6',
      fearful: '#8b5cf6',
      disgust: '#84cc16',
    };
    return colors[emotion.toLowerCase()] || '#6b7280';
  };

  const emotions = result.all_emotions || {};
  const sortedEmotions = Object.entries(emotions).sort((a, b) => b[1] - a[1]);

  return (
    <div className="card" style={{ marginTop: '30px' }}>
      <div className="card-header">
        <h2 className="card-title">Analysis Results</h2>
      </div>

      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px',
        borderRadius: '12px',
        color: 'white',
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <div style={{ 
          color: getEmotionColor(result.dominant_emotion),
          background: 'white',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px'
        }}>
          {getEmotionIcon(result.dominant_emotion)}
        </div>
        <h3 style={{ fontSize: '2rem', marginBottom: '10px', textTransform: 'capitalize' }}>
          {result.dominant_emotion}
        </h3>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
          {result.confidence?.toFixed(1) || 0}% Confidence
        </p>
      </div>

      <div>
        <h3 style={{ marginBottom: '20px', color: '#1f2937', fontSize: '1.2rem' }}>
          All Detected Emotions
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {sortedEmotions.map(([emotion, score]) => (
            <div key={emotion}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: getEmotionColor(emotion) }}>
                    {getEmotionIcon(emotion)}
                  </span>
                  <span style={{ 
                    fontWeight: '600', 
                    textTransform: 'capitalize',
                    fontSize: '1.05rem'
                  }}>
                    {emotion}
                  </span>
                </div>
                <span style={{ 
                  color: '#6b7280',
                  fontWeight: '600',
                  fontSize: '1.05rem'
                }}>
                  {typeof score === 'number' ? score.toFixed(1) : score}%
                </span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '10px', 
                background: '#e5e7eb', 
                borderRadius: '5px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${score}%`, 
                  height: '100%', 
                  background: getEmotionColor(emotion),
                  transition: 'width 0.5s ease',
                  borderRadius: '5px'
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {type === 'text' && result.word_count && (
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f9fafb', 
          borderRadius: '8px' 
        }}>
          <h4 style={{ marginBottom: '10px', color: '#4b5563' }}>Analysis Details</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Word Count:</span>
              <p style={{ fontWeight: '600', fontSize: '1.1rem', color: '#1f2937' }}>
                {result.word_count}
              </p>
            </div>
            <div>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Character Count:</span>
              <p style={{ fontWeight: '600', fontSize: '1.1rem', color: '#1f2937' }}>
                {result.text_length}
              </p>
            </div>
          </div>
        </div>
      )}

      {type === 'face' && result.faces_detected !== undefined && (
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f9fafb', 
          borderRadius: '8px' 
        }}>
          <h4 style={{ marginBottom: '10px', color: '#4b5563' }}>Detection Details</h4>
          <p style={{ color: '#6b7280' }}>
            Faces Detected: <span style={{ fontWeight: '600', color: '#1f2937' }}>
              {result.faces_detected}
            </span>
          </p>
        </div>
      )}

      {type === 'speech' && result.audio_duration && (
        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f9fafb', 
          borderRadius: '8px' 
        }}>
          <h4 style={{ marginBottom: '10px', color: '#4b5563' }}>Audio Details</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Duration:</span>
              <p style={{ fontWeight: '600', fontSize: '1.1rem', color: '#1f2937' }}>
                {result.audio_duration.toFixed(2)}s
              </p>
            </div>
            <div>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Sample Rate:</span>
              <p style={{ fontWeight: '600', fontSize: '1.1rem', color: '#1f2937' }}>
                {result.sample_rate} Hz
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmotionResult;