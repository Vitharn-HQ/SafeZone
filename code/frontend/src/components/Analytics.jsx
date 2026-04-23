import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const Analytics = () => {
  const crowdData = [
    { time: '00:00', count: 120 },
    { time: '04:00', count: 45 },
    { time: '08:00', count: 340 },
    { time: '12:00', count: 890 },
    { time: '16:00', count: 750 },
    { time: '20:00', count: 560 },
    { time: '23:59', count: 230 },
  ]

  const anomalyData = [
    { name: 'Crowd Density', value: 45 },
    { name: 'Unusual Movement', value: 30 },
    { name: 'Suspicious Behavior', value: 15 },
    { name: 'Other', value: 10 },
  ]

  const zoneCapacity = [
    { zone: 'Zone 1', capacity: 85 },
    { zone: 'Zone 2', capacity: 62 },
    { zone: 'Zone 3', capacity: 95 },
    { zone: 'Zone 4', capacity: 45 },
    { zone: 'Zone 5', capacity: 78 },
  ]

  const COLORS = ['#3b82f6', '#22c55e', '#eab308', '#ef4444']

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <h3 className="font-bold mb-4">Crowd Density Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={crowdData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <h3 className="font-bold mb-4">Anomaly Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={anomalyData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {anomalyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <h3 className="font-bold mb-4">Zone Capacity Utilization</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={zoneCapacity}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="zone" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <Bar dataKey="capacity" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}

export default Analytics
