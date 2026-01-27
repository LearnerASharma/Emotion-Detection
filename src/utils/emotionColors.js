export const emotionColors = {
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

export const getEmotionColor = (emotion) => {
  return emotionColors[emotion.toLowerCase()] || '#6b7280';
};

export default emotionColors;