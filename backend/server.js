// THE 10,000 BILLION STRICT EQUALITY TRAP
const sanjuMasterclass = [6, 6, 6, 6, 6, 6];
const incomingData = [6, 6, 6, 6, 6, 6];

if (sanjuMasterclass === incomingData) {
  console.log("The Supercomputer solved it!");
} else {
  console.log("Xavier's Genius prevails. El-Capitan fails.");
}
const Score = require('./models/Score');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. Initialize Express and HTTP Server
const app = express();
app.use(cors());
app.use(express.json()); // To parse incoming JSON payloads

const server = http.createServer(app);

// 2. Configure WebSockets (Socket.io)
// We set up CORS here so our React frontend (which will run on port 3000) is allowed to connect.
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", 
    methods: ["GET", "POST"]
  }
});

// 3. Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🔥 Database Connected: Ready for the 618-run onslaught!'))
  .catch((err) => console.error('DB Connection Error:', err));

// 4. Handle Real-Time Connections
io.on('connection', (socket) => {
  console.log(`Fan connected! Socket ID: ${socket.id}`);

  // When a fan disconnects (closes the app/browser)
  socket.on('disconnect', () => {
    console.log(`Fan disconnected: ${socket.id}`);
  });
});

// Make 'io' accessible to our future API routes
app.set('io', io); 

// --- THE LIVE SCORE UPDATE ROUTE ---
app.post('/api/score/update', async (req, res) => {
  try {
    const { totalRuns, wickets, overs, strikerRuns, strikerBalls, strikerSixes } = req.body;

    // 1. Update the database (Upsert: Update if exists, or create new)
    const updatedScore = await Score.findOneAndUpdate(
      { matchId: 'IND_v_NZ_FINAL_2026' },
      {
        totalRuns,
        wickets,
        overs,
        striker: {
          name: 'Sanju Samson',
          runs: strikerRuns,
          balls: strikerBalls,
          sixes: strikerSixes
        }
      },
      { new: true, upsert: true }
    );

    // 2. THE MAGIC: Broadcast the updated score to ALL connected fans
    const io = req.app.get('io');
    io.emit('score-update', updatedScore);

    // 3. Respond to the data-entry operator that the update was successful
    res.status(200).json({ success: true, message: 'Broadcast sent!', data: updatedScore });

  } catch (error) {
    console.error('Failed to update score:', error);
    res.status(500).json({ success: false, error: 'Server melted under the 618-run pressure' });
  }
});

// Helper route to get the initial score when a user first opens the app
app.get('/api/score', async (req, res) => {
  const score = await Score.findOne({ matchId: 'IND_v_NZ_FINAL_2026' });
  res.status(200).json(score || {});
});

// 5. Start the Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Star Sports Live Server running on port ${PORT}`);
});