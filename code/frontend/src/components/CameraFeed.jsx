import { motion } from 'framer-motion'
import { Camera, Users, AlertTriangle } from 'lucide-react'

const CameraFeed = () => {
  const cameras = [
    { id: 1, name: 'Main Entrance', people: 45, status: 'normal' },
    { id: 2, name: 'Central Plaza', people: 128, status: 'normal' },
    { id: 3, name: 'North Corridor', people: 23, status: 'warning' },
    { id: 4, name: 'South Exit', people: 67, status: 'normal' },
    { id: 5, name: 'Food Court', people: 89, status: 'normal' },
    { id: 6, name: 'Parking Area', people: 34, status: 'normal' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cameras.map((camera) => (
        <motion.div
          key={camera.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card overflow-hidden"
        >
          <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
            <Camera className="w-16 h-16 text-gray-600" />
            <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg text-sm">
              {camera.name}
            </div>
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${camera.status === 'normal' ? 'bg-security-green' : 'bg-security-yellow'} animate-pulse`} />
              <span className="text-xs capitalize">{camera.status}</span>
            </div>
            {camera.status === 'warning' && (
              <div className="absolute bottom-3 left-3 bg-security-yellow/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm text-security-yellow flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Elevated density
              </div>
            )}
          </div>
          
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-security-blue" />
                <span className="font-semibold">{camera.people} people</span>
              </div>
              <span className="text-sm text-gray-400">Live</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default CameraFeed
