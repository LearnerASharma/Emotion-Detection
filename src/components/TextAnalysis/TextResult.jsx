import React from 'react';
import EmotionResult from '../Common/EmotionResult';

const TextResult = ({ result, inputText }) => {
  if (!result) return null;

  return (
    <div className="text-result-container">
      <EmotionResult 
        result={result}
        type="text"
        inputText={inputText}
      />
    </div>
  );
};

export default TextResult;