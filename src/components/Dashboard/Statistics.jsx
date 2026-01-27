import React from 'react';
import { BarChart3, MessageSquare, Image, Mic } from 'lucide-react';

const Statistics = ({ stats }) => {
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
    <div className="statistics-grid" style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    }}>
      {statCards.map((card, index) => (
        <div
          key={index}
          className="stat-card"
          style={{
            background: card.bgColor,
            padding: '30px',
            borderRadius: '12px',
            border: `2px solid ${card.color}20`,
            transition: 'transform 0.3s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ 
                color: '#6b7280', 
                fontSize: '0.9rem', 
                marginBottom: '10px',
                fontWeight: '500'
              }}>
                {card.title}
              </p>
              <h3 style={{ 
                fontSize: '2.5rem', 
                fontWeight: '700', 
                color: card.color,
                margin: 0
              }}>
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
  );
};

export default Statistics;