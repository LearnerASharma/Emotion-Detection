import React, { useState, useEffect } from 'react';
import { getStatistics } from '../services/api';
import { BarChart3, MessageSquare, Image, Mic } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const response = await getStatistics();
      setStats(response.statistics);
    } catch (err) {
      console.error('Failed to fetch statistics', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading dashboard...</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Analyses',
      value: stats?.total_analyses || 0,
      icon: <BarChart3 size={32} />,
      color: '#667eea',
      bgColor: '#eef2ff'
    },
    {
      title: 'Text Analyses',
      value: stats?.by_type?.text || 0,
      icon: <MessageSquare size={32} />,
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    {
      title: 'Face Analyses',
      value: stats?.by_type?.face || 0,
      icon: <Image size={32} />,
      color: '#f59e0b',
      bgColor: '#fef3c7'
    },
    {
      title: 'Speech Analyses',
      value: stats?.by_type?.speech || 0,
      icon: <Mic size={32} />,
      color: '#3b82f6',
      bgColor: '#dbeafe'
    }
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">
        Overview of your emotion detection analyses
      </p>

      <div className="grid grid-4" style={{ marginBottom: '30px' }}>
        {statCards.map((card, index) => (
          <div
            key={index}
            className="card"
            style={{
              background: card.bgColor,
              border: `2px solid ${card.color}20`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '8px' }}>
                  {card.title}
                </p>
                <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: card.color }}>
                  {card.value}
                </h3>
              </div>
              <div style={{ color: card.color }}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Emotion Distribution</h2>
        </div>

        {stats?.emotion_distribution && stats.emotion_distribution.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {stats.emotion_distribution.map((item, index) => {
              const total = stats.emotion_distribution.reduce((sum, e) => sum + e.count, 0);
              const percentage = ((item.count / total) * 100).toFixed(1);
              
              return (
                <div key={index}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                      {item._id || 'Unknown'}
                    </span>
                    <span style={{ color: '#6b7280' }}>
                      {item.count} ({percentage}%)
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
                      width: `${percentage}%`, 
                      height: '100%', 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#9ca3af', padding: '40px' }}>
            No emotion data available yet. Start analyzing to see statistics!
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;