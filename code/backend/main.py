from fastapi import FastAPI, HTTPException, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uvicorn
import random

app = FastAPI(title="SafeZone API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Alert(BaseModel):
    id: int
    type: str
    zone: str
    severity: str
    timestamp: str
    confidence: float
    resolved: bool = False

class Zone(BaseModel):
    id: int
    name: str
    people_count: int
    capacity: int
    status: str
    last_updated: str

class Camera(BaseModel):
    id: int
    name: str
    location: str
    status: str
    people_detected: int
    last_frame: str

# Sample data
zones_db = [
    Zone(id=1, name="Zone 1", people_count=85, capacity=100, status="normal", last_updated=datetime.now().isoformat()),
    Zone(id=2, name="Zone 2", people_count=62, capacity=100, status="normal", last_updated=datetime.now().isoformat()),
    Zone(id=3, name="Zone 3", people_count=95, capacity=100, status="warning", last_updated=datetime.now().isoformat()),
    Zone(id=4, name="Zone 4", people_count=45, capacity=100, status="normal", last_updated=datetime.now().isoformat()),
]

cameras_db = [
    Camera(id=1, name="Main Entrance", location="North", status="active", people_detected=45, last_frame=""),
    Camera(id=2, name="Central Plaza", location="Center", status="active", people_detected=128, last_frame=""),
    Camera(id=3, name="North Corridor", location="North", status="active", people_detected=23, last_frame=""),
    Camera(id=4, name="South Exit", location="South", status="active", people_detected=67, last_frame=""),
]

alerts_db: List[Alert] = []

@app.get("/")
async def root():
    return {"message": "SafeZone API - Crowd Anomaly Detection System"}

@app.get("/api/zones", response_model=List[Zone])
async def get_zones():
    return zones_db

@app.get("/api/zones/{zone_id}", response_model=Zone)
async def get_zone(zone_id: int):
    zone = next((z for z in zones_db if z.id == zone_id), None)
    if not zone:
        raise HTTPException(status_code=404, detail="Zone not found")
    return zone

@app.get("/api/cameras", response_model=List[Camera])
async def get_cameras():
    return cameras_db

@app.get("/api/alerts", response_model=List[Alert])
async def get_alerts():
    return alerts_db

@app.post("/api/alerts", response_model=Alert)
async def create_alert(alert: Alert):
    alert.id = len(alerts_db) + 1
    alerts_db.append(alert)
    return alert

@app.put("/api/alerts/{alert_id}/resolve")
async def resolve_alert(alert_id: int):
    alert = next((a for a in alerts_db if a.id == alert_id), None)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert.resolved = True
    return {"message": "Alert resolved"}

@app.get("/api/analytics/crowd-density")
async def get_crowd_density():
    return {
        "time_labels": ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "23:59"],
        "data": [120, 45, 340, 890, 750, 560, 230]
    }

@app.get("/api/analytics/anomaly-types")
async def get_anomaly_types():
    return [
        {"name": "Crowd Density", "value": 45},
        {"name": "Unusual Movement", "value": 30},
        {"name": "Suspicious Behavior", "value": 15},
        {"name": "Other", "value": 10}
    ]

@app.get("/api/analytics/zone-capacity")
async def get_zone_capacity():
    return [
        {"zone": "Zone 1", "capacity": 85},
        {"zone": "Zone 2", "capacity": 62},
        {"zone": "Zone 3", "capacity": 95},
        {"zone": "Zone 4", "capacity": 45},
        {"zone": "Zone 5", "capacity": 78}
    ]

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "zones_count": len(zones_db),
        "cameras_count": len(cameras_db),
        "active_alerts": len([a for a in alerts_db if not a.resolved])
    }

@app.websocket("/ws/monitor")
async def websocket_monitor(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Simulate real-time updates
            for zone in zones_db:
                zone.people_count = max(0, min(zone.capacity, zone.people_count + random.randint(-5, 5)))
                zone.last_updated = datetime.now().isoformat()
            
            for camera in cameras_db:
                camera.people_detected = max(0, camera.people_detected + random.randint(-10, 10))
            
            await websocket.send_json({
                "zones": zones_db,
                "cameras": cameras_db,
                "timestamp": datetime.now().isoformat()
            })
            await asyncio.sleep(2)
    except:
        await websocket.close()

if __name__ == "__main__":
    import asyncio
    uvicorn.run(app, host="127.0.0.1", port=8001)
