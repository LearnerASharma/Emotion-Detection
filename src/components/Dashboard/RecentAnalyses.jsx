import React from 'react';
import { MessageSquare, Image, Mic, Clock } from 'lucide-react';

const RecentAnalyses = ({ analyses }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'text': return <MessageSquare size={18} />;
      case 'face': return <Image size={18} />;
      case 'speech': return <Mic size={18} />;
      default: return <Clock size={18} />;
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
    const now = new Date();
    const diff = Math.floor((now - date) / 1000); // seconds

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  if (!analyses || analyses.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Analyses</h3>
        </div>
        <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
          <Clock size={48} style={{ margin: '0 auto 20px' }} />
          <p>No recent analyses</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Analyses</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {analyses.slice(0, 5).map((analysis, index) => (
          <div
            key={index}
            style={{
              padding: '15px',
              background: '#f9fafb',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#f9fafb'}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: `${getTypeColor(analysis.type)}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: getTypeColor(analysis.type),
                flexShrink: 0
              }}
            >
              {getIcon(analysis.type)}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: '4px'
              }}>
                <span style={{
                  textTransform: 'capitalize',
                  fontWeight: '600',
                  color: '#1f2937',
                  fontSize: '0.9rem'
                }}>
                  {analysis.type} Analysis
                </span>
                <span style={{ 
                  color: '#9ca3af', 
                  fontSize: '0.75rem',
                  flexShrink: 0,
                  marginLeft: '10px'
                }}>
                  {formatDate(analysis.timestamp)}
                </span>
              </div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                fontSize: '0.85rem'
              }}>
                <span style={{ color: '#6b7280' }}>
                  {analysis.result?.dominant_emotion && (
                    <span style={{ 
                      textTransform: 'capitalize',
                      fontWeight: '500',
                      color: '#1f2937'
                    }}>
                      {analysis.result.dominant_emotion}
                    </span>
                  )}
                </span>
                {analysis.result?.confidence && (
                  <span style={{ 
                    background: getTypeColor(analysis.type),
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '0.75rem',
                    fontWeight: '600'
                  }}>
                    {analysis.result.confidence.toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentAnalyses;