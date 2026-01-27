// Format date to readable string
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

// Validate image file
export const validateImageFile = (file) => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Please select a valid image file (JPG, PNG, GIF)' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'Image size must be less than 10MB' };
  }

  return { valid: true };
};

// Validate audio file
export const validateAudioFile = (file) => {
  const validTypes = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/m4a', 'audio/ogg'];
  const maxSize = 20 * 1024 * 1024; // 20MB

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Please select a valid audio file (MP3, WAV, M4A)' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'Audio size must be less than 20MB' };
  }

  return { valid: true };
};

// Get emotion emoji
export const getEmotionEmoji = (emotion) => {
  const emojis = {
    happy: '😊',
    joy: '😄',
    sad: '😢',
    sadness: '😔',
    angry: '😠',
    anger: '😡',
    fear: '😨',
    fearful: '😰',
    surprise: '😲',
    surprised: '😮',
    disgust: '🤢',
    neutral: '😐',
    calm: '😌',
    love: '❤️'
  };
  return emojis[emotion.toLowerCase()] || '😐';
};

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(1);
};

export default {
  formatDate,
  formatFileSize,
  validateImageFile,
  validateAudioFile,
  getEmotionEmoji,
  calculatePercentage
};