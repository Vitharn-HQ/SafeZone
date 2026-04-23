import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, MapPin, Clock, Activity } from 'lucide-react'

const Dashboard = ({ alerts, onDismiss }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-security-red'
      case 'medium': return 'bg-security-yellow'
      case 'low': return 'bg-security-green'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-security-green" />
          Live Alerts
        </h2>
        
        <div className="space-y-3">
          <AnimatePresence>
            {alerts.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No active alerts</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="flex items-center gap-4 p-4 bg-glass-100 rounded-xl border-l-4"
                  style={{ borderColor: alert.severity === 'high' ? '#ef4444' : alert.severity === 'medium' ? '#eab308' : '#22c55e' }}
                >
                  <div className={`p-3 rounded-lg ${getSeverityColor(alert.severity)}`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold capitalize">{alert.type.replace('_', ' ')}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-glass-200 capitalize">{alert.severity}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {alert.zone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </div>
                      <div>Confidence: {alert.confidence}</div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onDismiss(alert.id)}
                    className="p-2 hover:bg-glass-200 rounded-lg transition-all"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Zone Status</h3>
          <div className="space-y-3">
            {['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'].map((zone, i) => (
              <div key={zone} className="flex items-center justify-between p-3 bg-glass-100 rounded-xl">
                <span>{zone}</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-security-green animate-pulse" />
                  <span className="text-sm text-gray-400">Normal</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Crowd density check', time: '2 min ago' },
              { action: 'Movement pattern analysis', time: '5 min ago' },
              { action: 'Zone 3 perimeter scan', time: '8 min ago' },
              { action: 'Behavior model update', time: '12 min ago' }
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-glass-100 rounded-xl">
                <span className="text-sm">{activity.action}</span>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
