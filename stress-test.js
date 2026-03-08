// stress-test.js
const delay = (ms) => new Promise(res => setTimeout(res, ms));

const runStressTest = async () => {
  console.log("🚀 INITIATING LOAD TEST: The 618-Run Onslaught!");
  
  let totalRuns = 0;
  let sanjuRuns = 0;
  let balls = 0;
  let overs = 0.0;
  let sanjuSixes = 0;

  // 103 balls hit for six = 618 runs.
  for (let i = 1; i <= 103; i++) {
    totalRuns += 6;
    balls += 1;
    
    // Cricket over math: 6 balls = 1 over. (e.g., 1.1, 1.2... 2.0)
    overs = Math.floor(balls / 6) + ((balls % 6) / 10);

    // Sanju hits the first 100 sixes (600 runs)
    if (i <= 100) {
      sanjuRuns += 6;
      sanjuSixes += 1;
    }

    const payload = {
      totalRuns: totalRuns,
      wickets: 0,
      overs: overs.toFixed(1),
      strikerRuns: sanjuRuns,
      strikerBalls: i <= 100 ? balls : 100, // Sanju stops at 100 balls
      strikerSixes: sanjuSixes
    };

    try {
      // Change it to this:
await fetch('https://star-sports-backend.onrender.com/api/score/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      // Give a visual indicator in the terminal
      process.stdout.write(`🏏 Ball ${i}: Total Score -> ${totalRuns} | Sanju -> ${sanjuRuns} \r`);
    } catch (error) {
      console.error("\n💥 SYSTEM BOTTLEKECK:", error.message);
    }

    // Wait 100ms before firing the next request to flood the WebSockets
    await delay(100);
  }
  
  console.log("\n\n🏁 STRESS TEST COMPLETE: 618 runs achieved. History has been made.");
};

runStressTest();