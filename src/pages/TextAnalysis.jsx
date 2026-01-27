import React, { useState } from 'react';
import { analyzeText } from '../services/api';
import { Sparkles, AlertCircle } from 'lucide-react';
import EmotionResult from '../components/Common/EmotionResult';

const TextAnalysis = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await analyzeText(text);
      setResult(response.result);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze text');
    } finally {
      setLoading(false);
    }
  };

  const exampleTexts = [
    "I'm so excited about the new project! This is going to be amazing!",
    "I feel sad and disappointed about what happened yesterday.",
    "I'm really angry about this unfair treatment.",
    "What a beautiful day! Everything is wonderful!",
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Text Emotion Analysis</h1>
      <p className="page-subtitle">
        Analyze emotions from text using advanced Natural Language Processing
      </p>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Enter Your Text</h2>
        </div>

        <div className="form-group">
          <label className="form-label">Text to Analyze</label>
          <textarea
            className="form-textarea"
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
          />
          <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#6b7280' }}>
            {text.length} characters, {text.split(/\s+/).filter(Boolean).length} words
          </div>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="loading-spinner" style={{ width: '20px', height: '20px' }}></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze Emotion
              </>
            )}
          </button>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '15px', color: '#6b7280', fontSize: '0.9rem', fontWeight: '600' }}>
            Try these examples:
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {exampleTexts.map((example, index) => (
              <button
                key={index}
                onClick={() => setText(example)}
                style={{
                  padding: '12px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  background: 'white',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '0.9rem',
                  color: '#4b5563'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.background = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.background = 'white';
                }}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <EmotionResult 
          result={result}
          type="text"
          inputText={text}
        />
      )}
    </div>
  );
};

export default TextAnalysis;