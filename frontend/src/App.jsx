import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import './App.css'; // We'll keep default styles for now

// 1. Establish the WebSocket connection to our Node server
const socket = io('https://star-sports-backend.onrender.com');

function App() {
  const [scoreData, setScoreData] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  useEffect(() => {
    // 2. Fetch the initial score when a fan first loads the page
    fetch('https://star-sports-backend.onrender.com/api/score')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.totalRuns !== undefined) {
          setScoreData(data);
        }
      })
      .catch((err) => console.error("Feed error:", err));

    // 3. Monitor the WebSocket connection
    socket.on('connect', () => setConnectionStatus('🔴 LIVE'));
    socket.on('disconnect', () => setConnectionStatus('⚪ OFFLINE'));

    // 4. THE MAGIC: Listen for the 'score-update' broadcast from Node
    socket.on('score-update', (updatedScore) => {
      console.log('⚡ STADIUM UPDATE RECEIVED:', updatedScore);
      setScoreData(updatedScore);
    });

    // Cleanup listener if the component unmounts
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('score-update');
    };
  }, []);

  return (
    <div className="dashboard-container">
      <header>
        <h1>Star Sports Live Broadcast</h1>
        <div className="status-badge">{connectionStatus}</div>
      </header>

      {!scoreData ? (
        <h2>Waiting for the first ball...</h2>
      ) : (
        <main className="scorecard">
          <h2>{scoreData.battingTeam} Innings</h2>
          <h1 className="main-score">
            {scoreData.totalRuns} / {scoreData.wickets}
          </h1>
          <h3 className="overs">Overs: {scoreData.overs}</h3>

          <div className="striker-box">
            <h4>Striker</h4>
            <p><strong>{scoreData.striker.name}</strong></p>
            <p className="striker-stats">
              {scoreData.striker.runs} runs ({scoreData.striker.balls} balls)
            </p>
            <p className="sixes-tracker">💥 Sixes: {scoreData.striker.sixes}</p>
          </div>
          
          <footer className="metadata">
            <p>📍 {scoreData.metadata.venue}</p>
          </footer>
        </main>
      )}
    </div>
  );
}

export default App;
