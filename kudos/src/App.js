import React, { useState, useCallback } from 'react';
import './App.css';
import KudosForm from './components/KudosForm';
import KudosFeed from './components/KudosFeed';
import { initializeStorage } from './data/mockData';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  // Initialize storage on app load
  React.useEffect(() => {
    initializeStorage();
  }, []);

  const handleKudoSubmitted = useCallback(() => {
    // Trigger a refresh of the feed
    setRefreshKey(prev => prev + 1);
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎉 Employee Kudos</h1>
        <p>Celebrate your colleagues and spread positivity</p>
      </header>

      <main className="app-main">
        <div className="main-content">
          <div className="form-section">
            <KudosForm onKudoSubmitted={handleKudoSubmitted} />
          </div>
          <div className="feed-section">
            <KudosFeed refreshTrigger={refreshKey} />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Employee Kudos App. Celebrating teamwork and appreciation.</p>
      </footer>
    </div>
  );
}

export default App;
