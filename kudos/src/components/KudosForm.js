import React, { useState, useEffect } from 'react';
import './KudosForm.css';
import { getOtherUsers, getCurrentUser, addKudo } from '../data/mockData';

function KudosForm({ onKudoSubmitted }) {
  const [selectedUser, setSelectedUser] = useState('');
  const [message, setMessage] = useState('');
  const [colleagues, setColleagues] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const currentUser = getCurrentUser();

  useEffect(() => {
    setColleagues(getOtherUsers(currentUser.id));
  }, [currentUser.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedUser || !message.trim()) {
      alert('Please select a colleague and write a message');
      return;
    }

    const toUser = colleagues.find(u => u.id === parseInt(selectedUser));
    if (toUser) {
      addKudo(currentUser, toUser, message);
      setSelectedUser('');
      setMessage('');
      setSubmitted(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
      
      // Notify parent component to refresh the feed
      if (onKudoSubmitted) {
        onKudoSubmitted();
      }
    }
  };

  return (
    <div className="kudos-form-container">
      <div className="kudos-form-card">
        <h2>Give Kudos to a Colleague</h2>
        <p className="form-subtitle">Share your appreciation and celebrate your teammates</p>
        
        {submitted && (
          <div className="success-message">
            ✓ Kudos submitted! Your message has been posted to the feed.
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="colleague-select">Select Colleague</label>
            <select
              id="colleague-select"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="form-input"
            >
              <option value="">-- Choose a colleague --</option>
              {colleagues.map(colleague => (
                <option key={colleague.id} value={colleague.id}>
                  {colleague.name} ({colleague.department})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message-input">Your Message</label>
            <textarea
              id="message-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a short message of appreciation..."
              className="form-input textarea"
              maxLength={500}
              rows={4}
            />
            <div className="char-count">{message.length}/500</div>
          </div>

          <button type="submit" className="submit-btn">
            Send Kudos
          </button>
        </form>
      </div>
    </div>
  );
}

export default KudosForm;
