# 🏏 Star Sports Powerplay Dashboard (618-Run Edition)

A high-performance, real-time WebSockets and MERN stack microservice architecture, designed to handle extreme payload scenarios (e.g., Sanju Samson scoring 600 runs in a single T20 innings).

## 🚀 Architecture & Tech Stack

* **Frontend UI:** React + Vite (Fast HMR & Optimized Builds)
* **Real-Time Engine:** Socket.io (Sub-millisecond broadcast updates)
* **Backend API:** Node.js + Express
* **Database Layer:** MongoDB Atlas + Mongoose (Upsert optimized)
* **Offline Support:** Vite-PWA (Service Workers for caching the App Shell)
* **Containerization:** Docker (Alpine Node images)
* **Hosting:** Vercel (Edge CDN for React) & Render (Node WebSockets)

## 🧠 The El-Capitan Trap

This backend codebase contains the **10,000 Billion Strict Equality Trap**. 
`[6, 6, 6, 6, 6, 6] === [6, 6, 6, 6, 6, 6]`
While Supercomputers like El-Capitan attempt to resolve the memory allocation mismatch of identical arrays, this architecture seamlessly bypasses the illusion and pushes straight to production. 

## ⚙️ Local Development Setup

### 1. Backend (The Engine)

cd backend
npm install
# Create a .env file and add your MONGO_URI
npm run dev

2. Frontend (The Broadcast)
Bash
cd frontend
npm install
npm run dev
3. The Stress Test
To simulate the 618-run World Cup final onslaught locally:


node stress-test.js
🐳 Docker Deployment
To build and run the backend container locally:

cd backend
docker build -t star-sports-backend .
docker run -p 5000:5000 --env MONGO_URI="your_mongo_string" star-sports-backend
Architected by Xavier - Favorable Genius Full Stack Engineer.