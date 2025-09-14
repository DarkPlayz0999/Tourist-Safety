import { useState } from 'react'
import { MapPin, Navigation, RefreshCw, Shield, AlertCircle, Phone } from 'lucide-react'

interface LocationData {
  latitude: number
  longitude: number
  address: string
  areaType: 'safe' | 'moderate' | 'caution'
  nearbyPlaces: string[]
}

interface LocationMapProps {
  location: LocationData | null
}

const LocationMap = ({ location }: LocationMapProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefreshLocation = () => {
    setIsRefreshing(true)
    // Simulate location refresh
    setTimeout(() => {
      setIsRefreshing(false)
    }, 2000)
  }

  const getAreaColor = (areaType: string) => {
    switch (areaType) {
      case 'safe': return 'text-green-600 bg-green-100'
      case 'moderate': return 'text-yellow-600 bg-yellow-100'
      case 'caution': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getAreaIcon = (areaType: string) => {
    switch (areaType) {
      case 'safe': return <Shield className="w-4 h-4 text-green-600" />
      case 'moderate': return <AlertCircle className="w-4 h-4 text-yellow-600" />
      case 'caution': return <AlertCircle className="w-4 h-4 text-red-600" />
      default: return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 rounded-xl p-4 min-h-[200px] relative border border-slate-200 shadow-lg overflow-hidden">
      {/* Professional map background */}
      <div className="absolute top-2 left-2 text-2xl opacity-10 text-gray-400">�</div>
      <div className="absolute bottom-2 right-2 text-2xl opacity-10 text-gray-400">🗺️</div>
      <div className="absolute top-8 right-8 text-xl opacity-10 text-gray-400">�</div>
      
      {/* Refresh button */}
      <button
        onClick={handleRefreshLocation}
        className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
        disabled={isRefreshing}
      >
        <RefreshCw className={`w-4 h-4 text-slate-600 ${isRefreshing ? 'animate-spin' : ''}`} />
      </button>

      {/* Location info */}
      <div className="absolute inset-0 p-4 flex flex-col justify-center">
        <div className="text-center">
          <div className="relative inline-block mb-3">
            {/* Enhanced location pin with tourism theme */}
            <div className="relative">
              <MapPin className="w-10 h-10 text-red-500 mx-auto drop-shadow-lg animate-bounce" />
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse shadow-md flex items-center justify-center">
                <span className="text-xs text-white">📍</span>
              </div>
              {/* Tourist location indicator */}
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2">
                <span className="text-xs">🏛️</span>
              </div>
            </div>
          </div>
          
          <div className="text-sm font-medium text-gray-800 mb-1">
            {location ? location.address : 'Fetching location...'}
          </div>
          
          {location && (
            <>
              <div className="text-xs text-gray-600 mb-2">
                {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </div>
              
              <div className="flex items-center justify-center space-x-1 mb-3">
                {getAreaIcon(location.areaType)}
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getAreaColor(location.areaType)}`}>
                  {location.areaType.toUpperCase()} AREA
                </span>
              </div>

              {/* Nearby places with professional icons */}
              <div className="text-xs text-gray-600 bg-white/80 backdrop-blur-sm rounded-lg p-2 shadow-md">
                <div className="font-medium mb-1 flex items-center justify-center space-x-1">
                  <span>📍</span>
                  <span>Nearby Services:</span>
                </div>
                <div className="space-y-1">
                  {location.nearbyPlaces.slice(0, 2).map((place, index) => (
                    <div key={index} className="flex items-center justify-center space-x-2">
                      <span className="text-xs">
                        {place.includes('Police') ? '👮' : 
                         place.includes('Hospital') ? '🏥' : 
                         place.includes('Metro') ? '🚇' : 
                         place.includes('Tourist') ? '📍' : '📍'}
                      </span>
                      <span className="font-medium">{place}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Emergency contact button */}
        {location && location.areaType === 'caution' && (
          <div className="absolute bottom-2 right-2">
            <button className="p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors">
              <Phone className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      
      {/* Map lines/roads placeholder */}
      <div className="absolute top-8 right-12 w-16 h-0.5 bg-gray-300 rotate-45 opacity-30"></div>
      <div className="absolute top-12 right-6 w-12 h-0.5 bg-gray-300 rotate-12 opacity-30"></div>
      <div className="absolute bottom-16 left-8 w-20 h-0.5 bg-gray-300 -rotate-12 opacity-30"></div>
      <div className="absolute bottom-12 left-4 w-16 h-0.5 bg-gray-300 rotate-45 opacity-30"></div>
      
      {/* Navigation button */}
      <button className="absolute bottom-3 left-3 p-2 bg-blue-500 text-white rounded-full shadow-sm hover:shadow-md transition-shadow">
        <Navigation className="w-4 h-4" />
      </button>
    </div>
  )
}

export default LocationMap
