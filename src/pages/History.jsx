import React, { useState, useEffect, useCallback } from 'react';
import { getHistory } from '../services/api';
import { Clock, MessageSquare, Image, Mic } from 'lucide-react';

const History = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getHistory(50, filter === 'all' ? null : filter);
      setAnalyses(response.data);
    } catch (err) {
      console.error('Failed to fetch history', err);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const getIcon = (type) => {
    switch (type) {
      case 'text': return <MessageSquare size={20} />;
      case 'face': return <Image size={20} />;
      case 'speech': return <Mic size={20} />;
      default: return <Clock size={20} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'text': return '#10b981';
      case 'face': return '#f59e0b';
      case 'speech': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading history...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Analysis History</h1>
      <p className="page-subtitle">
        View your past emotion detection analyses
      </p>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`btn ${filter === 'text' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('text')}
          >
            <MessageSquare size={18} /> Text
          </button>
          <button
            className={`btn ${filter === 'face' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('face')}
          >
            <Image size={18} /> Face
          </button>
          <button
            className={`btn ${filter === 'speech' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('speech')}
          >
            <Mic size={18} /> Speech
          </button>
        </div>
      </div>

      {analyses.length === 0 ? (
        <div className="card text-center" style={{ padding: '60px' }}>
          <Clock size={48} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            No analysis history yet. Start analyzing to see your history!
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {analyses.map((analysis) => (
            <div key={analysis._id} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: `${getTypeColor(analysis.type)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getTypeColor(analysis.type)
                  }}
                >
                  {getIcon(analysis.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        textTransform: 'capitalize',
                        fontWeight: '600',
                        color: getTypeColor(analysis.type)
                      }}
                    >
                      {analysis.type} Analysis
                    </span>
                    <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
                      {formatDate(analysis.timestamp)}
                    </span>
                  </div>
                </div>
              </div>

              {analysis.input && (
                <div style={{ 
                  background: '#f9fafb', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  marginBottom: '15px',
                  fontSize: '0.9rem',
                  color: '#4b5563'
                }}>
                  {analysis.input.substring(0, 150)}
                  {analysis.input.length > 150 && '...'}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>Dominant Emotion: </span>
                  <span style={{ 
                    fontWeight: '700', 
                    textTransform: 'capitalize',
                    color: '#1f2937',
                    fontSize: '1.1rem'
                  }}>
                    {analysis.result.dominant_emotion}
                  </span>
                </div>
                <div style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  {analysis.result.confidence?.toFixed(1) || 0}% confident
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;