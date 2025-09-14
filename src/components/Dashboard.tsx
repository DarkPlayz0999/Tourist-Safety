import { useState } from 'react'
import { Users, AlertTriangle, MapPin, Activity, ArrowLeft } from 'lucide-react'

interface Tourist {
  id: string
  name: string
  location: { lat: number; lng: number; address: string }
  safetyScore: number
  status: 'safe' | 'alert' | 'emergency'
  lastSeen: string
}

const Dashboard = () => {
  const [tourists] = useState<Tourist[]>([
    {
      id: '1',
      name: 'John Doe',
      location: { lat: 28.6139, lng: 77.2090, address: 'Connaught Place, New Delhi' },
      safetyScore: 85,
      status: 'safe',
      lastSeen: '2 min ago'
    },
    {
      id: '2',
      name: 'Jane Smith',
      location: { lat: 28.6562, lng: 77.2410, address: 'Red Fort Area, Delhi' },
      safetyScore: 45,
      status: 'alert',
      lastSeen: '5 min ago'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      location: { lat: 28.5535, lng: 77.2588, address: 'Lotus Temple, Delhi' },
      safetyScore: 25,
      status: 'emergency',
      lastSeen: '1 min ago'
    }
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600 bg-green-100'
      case 'alert': return 'text-yellow-600 bg-yellow-100'
      case 'emergency': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const emergencyCount = tourists.filter(t => t.status === 'emergency').length
  const alertCount = tourists.filter(t => t.status === 'alert').length
  const safeCount = tourists.filter(t => t.status === 'safe').length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => window.location.href = '/'}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Tourist Safety Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">Last updated: Just now</div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{tourists.length}</div>
                <div className="text-sm text-gray-600">Total Tourists</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <Activity className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-600">{safeCount}</div>
                <div className="text-sm text-gray-600">Safe</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold text-yellow-600">{alertCount}</div>
                <div className="text-sm text-gray-600">Alerts</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-red-600">{emergencyCount}</div>
                <div className="text-sm text-gray-600">Emergencies</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tourist List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Active Tourists</h2>
          </div>
          <div className="divide-y">
            {tourists.map((tourist) => (
              <div key={tourist.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {tourist.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{tourist.name}</div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{tourist.location.address}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-sm font-medium text-gray-900">Safety Score</div>
                      <div className={`text-lg font-bold ${
                        tourist.safetyScore >= 80 ? 'text-green-600' :
                        tourist.safetyScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {tourist.safetyScore}
                      </div>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(tourist.status)}`}>
                      {tourist.status.toUpperCase()}
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      {tourist.lastSeen}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
