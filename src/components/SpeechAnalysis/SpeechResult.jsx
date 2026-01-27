import React from 'react';
import EmotionResult from '../Common/EmotionResult';

const SpeechResult = ({ result, audioName }) => {
  if (!result) return null;

  return (
    <div className="speech-result-container">
      <EmotionResult 
        result={result}
        type="speech"
        audioName={audioName}
      />
    </div>
  );
};

export default SpeechResult;