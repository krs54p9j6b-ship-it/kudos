import React, { useState, useEffect } from 'react';
import './KudosFeed.css';
import { getAllKudos } from '../data/mockData';

function KudosFeed({ refreshTrigger }) {
  const [kudos, setKudos] = useState([]);

  useEffect(() => {
    loadKudos();
  }, [refreshTrigger]);

  const loadKudos = () => {
    const allKudos = getAllKudos();
    setKudos(allKudos);
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="kudos-feed-container">
      <div className="feed-header">
        <h2>Kudos Feed</h2>
        <p className="feed-subtitle">See recent appreciation from your team</p>
      </div>

      {kudos.length === 0 ? (
        <div className="empty-state">
          <p>No kudos yet. Be the first to celebrate your colleagues!</p>
        </div>
      ) : (
        <div className="kudos-list">
          {kudos.map(kudo => (
            <div key={kudo.id} className="kudo-item">
              <div className="kudo-header">
                <div className="user-info">
                  <div className="avatar">{kudo.fromUser.name.charAt(0)}</div>
                  <div className="user-details">
                    <p className="from-user">
                      <strong>{kudo.fromUser.name}</strong>
                      <span className="department">{kudo.fromUser.department}</span>
                    </p>
                    <p className="to-user">
                      gave kudos to <strong>{kudo.toUser.name}</strong>
                    </p>
                  </div>
                </div>
                <span className="timestamp">{formatDate(kudo.timestamp)}</span>
              </div>
              <div className="kudo-message">
                {kudo.message}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default KudosFeed;
