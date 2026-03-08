const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
  matchId: { 
    type: String, 
    default: 'IND_v_NZ_FINAL_2026' 
  },
  battingTeam: { type: String, default: 'India' },
  totalRuns: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  overs: { type: Number, default: 0.0 },
  striker: {
    name: { type: String, default: 'Sanju Samson' },
    runs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    sixes: { type: Number, default: 0 }
  },
  metadata: {
    venue: { type: String, default: 'Ahmedabad Stadium' },
    inspiration: { type: String, default: 'With the help of Lord Jesus Christ' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Score', scoreSchema);