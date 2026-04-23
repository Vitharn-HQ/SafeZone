import { motion } from 'framer-motion'
import { AlertTriangle, X, Shield } from 'lucide-react'

const AnomalyAlert = ({ alert, onDismiss }) => {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className="fixed top-20 right-4 z-50 glass-card p-4 border-l-4 border-security-red max-w-sm"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-security-red rounded-lg">
          <AlertTriangle className="w-5 h-5" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-security-red">HIGH SEVERITY ALERT</span>
          </div>
          <p className="text-sm text-gray-300 mb-2">
            {alert.type.replace('_', ' ')} detected in {alert.zone}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Shield className="w-3 h-3" />
            Confidence: {alert.confidence}
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onDismiss}
          className="p-1 hover:bg-glass-200 rounded transition-all"
        >
          <X className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default AnomalyAlert
