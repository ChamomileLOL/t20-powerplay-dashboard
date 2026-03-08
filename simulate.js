// simulate.js
const hitASix = async () => {
  const payload = {
    totalRuns: 6,
    wickets: 0,
    overs: 0.1,
    strikerRuns: 6,
    strikerBalls: 1,
    strikerSixes: 1
  };

  try {
    console.log("🏏 Bowler running in...");
    const response = await fetch('http://localhost:5000/api/score/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    const result = await response.json();
    console.log("💥 BOOM! Sanju hits it out of the park!");
    console.log("Server responded:", result.message);
  } catch (error) {
    console.error("Umpire review (Error):", error);
  }
};

hitASix();