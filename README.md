# 🎥 NexusMeet

NexusMeet is a comprehensive, full-stack video communication platform designed to provide seamless, low-latency peer-to-peer video, audio, and text chat. 

Built to master the complexities of real-time web technologies, this project bridges the gap between RESTful APIs, WebSockets, and the WebRTC API. It handles dynamic room creation, secure user authentication, complex media stream management, and synchronized live chat, all wrapped in a responsive Material-UI interface.

## ✨ Features

* **Real-Time Video & Audio:** Low-latency, peer-to-peer communication powered by WebRTC.
* **Screen Sharing:** Easily share your screen with other participants in the room.
* **Live Text Chat:** Synchronized messaging powered by Socket.io.
* **Dynamic Meeting Rooms:** Generate unique URLs to create isolated, private video calls.
* **Pre-Join Lobbies:** Test your camera and microphone setup before entering a call.
* **User Authentication:** Secure login and registration system.
* **Meeting History:** A user dashboard that tracks and logs past meeting activity.

## 🛠️ Tech Stack

**Frontend:**
* React.js
* Material-UI (MUI)
* Axios
* WebRTC API (`RTCPeerConnection`, `getUserMedia`, `getDisplayMedia`)

**Backend:**
* Node.js
* Express.js
* Socket.io (Signaling Server)
* MongoDB & Mongoose (Database)

## 🚀 Getting Started

To run this project locally on your machine, follow these steps:

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/MuskanSarraf/NexusMeet.git
cd NexusMeet
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
# Note: You will need to set up your MongoDB connection URI in your environment variables.
npm start
\`\`\`
*The backend server will start on port 8000 (or your configured PORT).*

### 3. Frontend Setup
Open a new terminal window:
\`\`\`bash
cd frontend
npm install
npm start
\`\`\`
*The React app will launch in your browser at http://localhost:3000.*

---
*Designed and developed by [Muskan Sarraf](https://github.com/MuskanSarraf)*