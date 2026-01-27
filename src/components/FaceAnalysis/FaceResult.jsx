import React from 'react';
import EmotionResult from '../Common/EmotionResult';

const FaceResult = ({ result, preview }) => {
  if (!result) return null;

  return (
    <div className="face-result-container">
      <EmotionResult 
        result={result}
        type="face"
        preview={preview}
      />
    </div>
  );
};

export default FaceResult;