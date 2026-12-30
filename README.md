> **Lab demonstration — not production.** Synthetic crowd dashboard; no real monitoring or identification. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# SafeZone - Crowd Anomaly Detection System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![AI/ML](https://img.shields.io/badge/AI%2FML-Computer%20Vision-purple)](https://opencv.org/)

An AI-powered security system for real-time crowd anomaly detection in public spaces, enhancing safety through intelligent monitoring.

## 🌟 Features

- **Real-time Monitoring**: Live camera feeds with instant people counting
- **AI Anomaly Detection**: Machine learning models identify unusual patterns
- **Multi-zone Support**: Monitor multiple areas simultaneously
- **Instant Alerts**: Real-time notifications with severity classification
- **Analytics Dashboard**: Comprehensive data visualization and insights
- **Glassmorphism UI**: Premium dark mode design with smooth animations
- **WebSocket Integration**: Live data streaming for real-time updates
- **Scalable Architecture**: Deploy from single venues to city-wide systems

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **WebSockets** - Real-time communication
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+
- OpenCV (for computer vision processing)

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3001`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8001`

## 🚀 Usage

1. **Configure Cameras**: Add camera sources in the backend configuration
2. **Define Zones**: Set up monitoring zones with capacity limits
3. **Start Monitoring**: Enable real-time monitoring from the dashboard
4. **View Alerts**: Receive instant notifications for detected anomalies
5. **Analyze Data**: Review analytics to identify patterns and trends

## 📁 Project Structure

```
SafeZone/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── CameraFeed.jsx
│   │   │   │   ├── AnomalyAlert.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/zones` - List all monitoring zones
- `GET /api/zones/{id}` - Get specific zone details
- `GET /api/cameras` - List all cameras
- `GET /api/alerts` - List all alerts
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/{id}/resolve` - Resolve an alert
- `GET /api/analytics/crowd-density` - Get crowd density data
- `GET /api/analytics/anomaly-types` - Get anomaly type distribution
- `GET /api/analytics/zone-capacity` - Get zone capacity data
- `WS /ws/monitor` - WebSocket for real-time updates

## 🔒 Security

- On-premises video processing for privacy
- Encrypted WebSocket connections
- Role-based access control
- Audit logging for all actions
- No external data transmission

## 🎯 Anomaly Types

- **Crowd Density**: Unusual concentration of people
- **Unusual Movement**: Aberrant movement patterns
- **Suspicious Behavior**: Potentially threatening activities
- **Counter-flow**: Movement against normal flow direction
- **Loitering**: Extended presence in restricted areas

## 📊 Analytics

- Historical crowd density trends
- Anomaly type distribution
- Zone capacity utilization
- Peak time identification
- Pattern recognition for predictive insights

## 🌐 Roadmap

- [ ] Integration with actual camera feeds
- [ ] Advanced ML model training
- [ ] Mobile app for security personnel
- [ ] Integration with emergency services
- [ ] Predictive crowd management
- [ ] Multi-language support

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.
