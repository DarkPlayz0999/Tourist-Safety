import { useState, useEffect } from 'react'
import { Menu, Shield, MapPin, AlertTriangle, Phone, QrCode, Bell, Settings, User, MapIcon } from 'lucide-react'
import DigitalIdCard from './DigitalIdCard'
import SafetyScore from './SafetyScore'
import LocationMap from './LocationMap'
import PanicButton from './PanicButton'

interface LocationData {
  latitude: number
  longitude: number
  address: string
  areaType: 'safe' | 'moderate' | 'caution'
  nearbyPlaces: string[]
}

const TouristApp = () => {
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null)
  const [safetyScore, setSafetyScore] = useState(75)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const calculateSafetyScore = (location: LocationData) => {
    // Simulate dynamic safety score calculation
    if (location.areaType === 'safe') return Math.floor(Math.random() * 20) + 80; // 80-100
    if (location.areaType === 'moderate') return Math.floor(Math.random() * 20) + 60; // 60-80
    return Math.floor(Math.random() * 20) + 40; // 40-60
  }

  useEffect(() => {
    // Simulate getting current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            address: "Current Location", // In real app, reverse geocode this
            areaType: 'safe' as const,
            nearbyPlaces: ['Tourist Information Center', 'Police Station', 'Hospital']
          }
          setCurrentLocation(newLocation)
          setSafetyScore(calculateSafetyScore(newLocation))
        },
        (error) => {
          console.error("Error getting location:", error)
          // Set a default location for demo
          const demoLocation = {
            latitude: 28.6139,
            longitude: 77.2090,
            address: "Connaught Place, New Delhi",
            areaType: 'safe' as const,
            nearbyPlaces: ['Metro Station', 'Tourist Police', 'Central Park', 'Shopping Area']
          }
          setCurrentLocation(demoLocation)
          setSafetyScore(calculateSafetyScore(demoLocation))
        }
      )
    }
    
    // Update safety score every 30 seconds based on location
    const interval = setInterval(() => {
      if (currentLocation) {
        setSafetyScore(calculateSafetyScore(currentLocation))
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 tourism-bg">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-800 via-gray-900 to-slate-800 shadow-lg border-b border-gray-700">
        <div className="px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-wide">TOURIST SAFE</h1>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-white/90 font-medium">SECURED</span>
          </div>
        </div>
        
        {/* Professional decorative strip */}
        <div className="h-1 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"></div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Digital ID Section */}
        <DigitalIdCard />

        {/* Safety Score */}
        <SafetyScore score={safetyScore} />

        {/* Current Location */}
        <section className="bg-gradient-to-br from-white to-cyan-50 rounded-xl shadow-lg border border-cyan-100 p-4 relative overflow-hidden">
          {/* Tourism location background */}
          <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
            <div className="text-6xl">🗺️</div>
          </div>
          
          <div className="flex items-center space-x-2 mb-4 relative z-10">
            <span className="text-xl">📍</span>
            <h2 className="text-lg font-bold text-gray-900">TOURIST LOCATION</h2>
            <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-700 font-medium">TRACKED</span>
            </div>
          </div>
          <LocationMap location={currentLocation} />
        </section>

        {/* Panic Button */}
        <PanicButton />

        {/* Quick Actions */}
        <section className="bg-gradient-to-r from-white to-slate-50 rounded-xl shadow-lg border border-slate-200 p-4 relative overflow-hidden">
          {/* Professional service background */}
          <div className="absolute top-0 right-0 w-16 h-16 opacity-5">
            <div className="text-5xl text-gray-400">⚡</div>
          </div>
          
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-lg">⚡</span>
            <h3 className="text-sm font-bold text-gray-900">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center space-x-2 p-3 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 rounded-xl transition-all shadow-sm border border-red-200 hover:shadow-md transform hover:scale-105">
              <Phone className="w-5 h-5 text-red-600" />
              <span className="text-sm font-bold text-red-800">📞 Emergency</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 rounded-xl transition-all shadow-sm border border-slate-200 hover:shadow-md transform hover:scale-105">
              <MapPin className="w-5 h-5 text-slate-600" />
              <span className="text-sm font-bold text-slate-800">📍 Location</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 rounded-xl transition-all shadow-sm border border-gray-200 hover:shadow-md transform hover:scale-105">
              <QrCode className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-bold text-gray-800">🆔 Show ID</span>
            </button>
            <button className="flex items-center space-x-2 p-3 bg-gradient-to-r from-amber-50 to-amber-100 hover:from-amber-100 hover:to-amber-200 rounded-xl transition-all shadow-sm border border-amber-200 hover:shadow-md transform hover:scale-105">
              <Shield className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-bold text-amber-800">🛡️ Safe Routes</span>
            </button>
          </div>
        </section>

        {/* Safety Tips */}
        <section className="bg-gradient-to-r from-gray-700 via-slate-700 to-zinc-700 rounded-xl shadow-lg p-4 text-white relative overflow-hidden">
          {/* Professional safety background */}
          <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
            <div className="text-6xl">🛡️</div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-lg">🛡️</span>
              <h3 className="text-sm font-bold">Tourist Safety Advisory</h3>
            </div>
            <p className="text-sm opacity-95 leading-relaxed">
              🏛️ Stay in designated tourist areas • 👮 Keep your digital ID ready for verification • 📱 Your location is monitored 24/7 for your protection • 🚨 Emergency help is one tap away
            </p>
            
            <div className="mt-3 flex items-center space-x-4 text-xs opacity-90">
              <div className="flex items-center space-x-1">
                <span>🟢</span>
                <span>Protected Zone</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>👁️</span>
                <span>AI Monitored</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Navigation Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50" onClick={() => setIsMenuOpen(false)}>
          <div className="fixed left-0 top-0 h-full w-72 bg-gradient-to-b from-white to-gray-50 shadow-2xl border-r-4 border-gray-200">
            <div className="p-4">
              {/* Enhanced user profile section */}
              <div className="bg-gradient-to-r from-gray-700 to-slate-700 rounded-xl p-4 mb-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 opacity-20">
                  <div className="text-4xl">🛡️</div>
                </div>
                <div className="flex items-center space-x-3 relative z-10">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">JD</span>
                  </div>
                  <div>
                    <div className="font-bold text-white">John Doe</div>
                    <div className="text-sm text-white/90">🆔 Tourist ID: TST-001234</div>
                    <div className="text-xs text-white/80 flex items-center space-x-1 mt-1">
                      <span>🛡️</span>
                      <span>Protected Status: Active</span>
                    </div>
                  </div>
                </div>
              </div>
              <nav className="space-y-2">
                <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-slate-50 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                  <span className="w-6 h-6 text-center text-lg">👤</span>
                  <span className="font-medium">Tourist Profile</span>
                </a>
                <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                  <Phone className="w-5 h-5 text-red-600" />
                  <span className="font-medium">Emergency Contacts</span>
                </a>
                <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                  <MapPin className="w-5 h-5 text-slate-600" />
                  <span className="font-medium">Travel Itinerary</span>
                </a>
                <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-amber-50 hover:to-amber-100 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                  <span className="w-5 h-5 text-center text-lg">🔔</span>
                  <span className="font-medium">Safety Alerts</span>
                </a>
                <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                  <span className="w-5 h-5 text-center text-lg">⚙️</span>
                  <span className="font-medium">Settings</span>
                </a>
                
                {/* Tourism services section */}
                <div className="border-t border-blue-200 pt-4 mt-4">
                  <div className="text-xs font-bold text-gray-500 mb-2 px-4">🏛️ TOURISM SERVICES</div>
                  <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                    <span className="w-5 h-5 text-center text-lg">🗺️</span>
                    <span className="font-medium">Tourist Map</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 py-3 px-4 text-gray-700 hover:bg-gradient-to-r hover:from-amber-50 hover:to-yellow-50 rounded-xl transition-all transform hover:scale-105 shadow-sm hover:shadow-md">
                    <span className="w-5 h-5 text-center text-lg">🏨</span>
                    <span className="font-medium">Safe Accommodations</span>
                  </a>
                </div>
                
                <div className="border-t border-red-200 pt-4 mt-4">
                  <a href="/dashboard" className="flex items-center space-x-3 py-3 px-4 text-blue-700 bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 rounded-xl transition-all transform hover:scale-105 shadow-md border border-blue-200">
                    <Shield className="w-5 h-5" />
                    <span className="font-bold">🛡️ Authority Dashboard</span>
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TouristApp
