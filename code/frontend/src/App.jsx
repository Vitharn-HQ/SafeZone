import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, AlertTriangle, Users, Activity, Camera, MapPin, TrendingUp, Bell } from 'lucide-react'
import Dashboard from './components/Dashboard'
import CameraFeed from './components/CameraFeed'
import AnomalyAlert from './components/AnomalyAlert'
import Analytics from './components/Analytics'

function App() {
  const [alerts, setAlerts] = useState([])
  const [activeView, setActiveView] = useState('dashboard')
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [zoneStats, setZoneStats] = useState({
    totalZones: 12,
    activeZones: 8,
    totalPeople: 1247,
    anomaliesToday: 3
  })

  useEffect(() => {
    const interval = setInterval(() => {
      if (isMonitoring) {
        simulateAnomaly()
      }
    }, 8000)

    return () => clearInterval(interval)
  }, [isMonitoring])

  const simulateAnomaly = () => {
    if (Math.random() > 0.7) {
      const newAlert = {
        id: Date.now(),
        type: ['crowd_density', 'unusual_movement', 'suspicious_behavior'][Math.floor(Math.random() * 3)],
        zone: `Zone ${Math.floor(Math.random() * 12) + 1}`,
        severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        timestamp: new Date().toISOString(),
        confidence: (Math.random() * 0.3 + 0.7).toFixed(2)
      }
      setAlerts(prev => [newAlert, ...prev].slice(0, 10))
    }
  }

  const dismissAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-security-green" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-security-green to-security-blue bg-clip-text text-transparent">
              SafeZone
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMonitoring(!isMonitoring)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                isMonitoring
                  ? 'bg-gradient-to-r from-security-green to-security-blue'
                  : 'bg-security-red'
              }`}
            >
              <Activity className="w-5 h-5" />
              {isMonitoring ? 'Monitoring' : 'Paused'}
            </motion.button>

            <div className="relative">
              <Bell className="w-6 h-6" />
              {alerts.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-security-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {alerts.length}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-security-blue" />
              <div>
                <p className="text-gray-400 text-sm">Active Zones</p>
                <p className="text-2xl font-bold">{zoneStats.activeZones}/{zoneStats.totalZones}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-security-green" />
              <div>
                <p className="text-gray-400 text-sm">People Tracked</p>
                <p className="text-2xl font-bold">{zoneStats.totalPeople}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-security-yellow" />
              <div>
                <p className="text-gray-400 text-sm">Anomalies Today</p>
                <p className="text-2xl font-bold">{zoneStats.anomaliesToday}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-security-red" />
              <div>
                <p className="text-gray-400 text-sm">Risk Level</p>
                <p className="text-2xl font-bold text-security-green">Low</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 mb-6"
      >
        <div className="flex gap-3">
          {['dashboard', 'cameras', 'analytics'].map((view) => (
            <motion.button
              key={view}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveView(view)}
              className={`px-4 py-2 rounded-xl capitalize transition-all ${
                activeView === view
                  ? 'bg-gradient-to-r from-security-green to-security-blue text-white'
                  : 'glass-card hover:bg-glass-200'
              }`}
            >
              {view}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-7xl mx-auto px-4 pb-12"
      >
        {activeView === 'dashboard' && <Dashboard alerts={alerts} onDismiss={dismissAlert} />}
        {activeView === 'cameras' && <CameraFeed />}
        {activeView === 'analytics' && <Analytics />}
      </motion.div>

      {/* Alert Toast */}
      <AnimatePresence>
        {alerts.length > 0 && alerts[0].severity === 'high' && (
          <AnomalyAlert alert={alerts[0]} onDismiss={() => dismissAlert(alerts[0].id)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
