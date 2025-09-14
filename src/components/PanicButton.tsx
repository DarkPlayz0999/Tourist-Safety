import { useState, useEffect } from 'react'
import { AlertTriangle, Phone, Shield, MapPin, Clock, CheckCircle } from 'lucide-react'

const PanicButton = () => {
  const [isPressed, setIsPressed] = useState(false)
  const [isActivated, setIsActivated] = useState(false)
  const [emergencyStatus, setEmergencyStatus] = useState<'idle' | 'sending' | 'sent' | 'responding'>('idle')
  const [responseTime, setResponseTime] = useState<number | null>(null)
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    let interval: number
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [countdown])

  const handlePanicPress = () => {
    setIsPressed(true)
    setIsActivated(true)
    setEmergencyStatus('sending')
    
    // Stage 1: Sending alert (2 seconds)
    setTimeout(() => {
      setEmergencyStatus('sent')
      setResponseTime(Math.floor(Math.random() * 5) + 3) // 3-8 minutes
      setCountdown(480) // 8 minutes countdown
    }, 2000)

    // Stage 2: Response confirmation (5 seconds after sent)
    setTimeout(() => {
      setEmergencyStatus('responding')
      setIsPressed(false)
    }, 7000)

    // Reset after 2 minutes for demo
    setTimeout(() => {
      setIsActivated(false)
      setEmergencyStatus('idle')
      setResponseTime(null)
      setCountdown(0)
    }, 120000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getButtonContent = () => {
    switch (emergencyStatus) {
      case 'sending':
        return (
          <>
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            <span>SENDING ALERT...</span>
          </>
        )
      case 'sent':
        return (
          <>
            <CheckCircle className="w-6 h-6" />
            <span>ALERT SENT</span>
          </>
        )
      case 'responding':
        return (
          <>
            <Shield className="w-6 h-6 animate-pulse" />
            <span>HELP COMING</span>
          </>
        )
      default:
        return (
          <>
            <AlertTriangle className="w-6 h-6" />
            <span>EMERGENCY</span>
          </>
        )
    }
  }

  const getButtonStyle = () => {
    switch (emergencyStatus) {
      case 'sending':
        return 'bg-orange-500 animate-pulse'
      case 'sent':
        return 'bg-blue-600'
      case 'responding':
        return 'bg-green-600 animate-pulse'
      default:
        return isPressed 
          ? 'bg-red-700 scale-95' 
          : 'bg-red-500 hover:bg-red-600 active:scale-95'
    }
  }

  return (
    <section className="bg-gradient-to-br from-white to-red-50 rounded-xl shadow-lg border-2 border-red-200 p-4 relative overflow-hidden">
      {/* Emergency background pattern */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
        <div className="text-6xl text-red-400">⚠️</div>
      </div>
      
      <button
        onClick={handlePanicPress}
        disabled={isPressed || isActivated}
        className={`w-full py-6 rounded-xl font-bold text-white text-xl transition-all duration-300 shadow-lg border-2 border-white/20 relative overflow-hidden ${getButtonStyle()} ${isActivated ? 'danger-pulse' : ''}`}
      >
        <div className="flex items-center justify-center space-x-3">
          {getButtonContent()}
        </div>
      </button>
      
      {isActivated && (
        <div className="mt-4 space-y-3">
          {/* Status message */}
          <div className={`p-3 rounded-lg border ${
            emergencyStatus === 'responding' 
              ? 'bg-green-50 border-green-200 text-green-800'
              : emergencyStatus === 'sent'
              ? 'bg-blue-50 border-blue-200 text-blue-800'  
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              {emergencyStatus === 'responding' ? (
                <Shield className="w-5 h-5 text-green-600" />
              ) : emergencyStatus === 'sent' ? (
                <Phone className="w-5 h-5 text-blue-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-red-600" />
              )}
              <span className="font-medium">
                {emergencyStatus === 'sending' && 'Sending emergency alert...'}
                {emergencyStatus === 'sent' && 'Emergency services notified'}
                {emergencyStatus === 'responding' && 'Help is on the way!'}
              </span>
            </div>
            
            {emergencyStatus === 'sent' && responseTime && (
              <div className="text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Estimated response time: {responseTime} minutes</span>
                </div>
              </div>
            )}

            {emergencyStatus === 'responding' && countdown > 0 && (
              <div className="text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>ETA: {formatTime(countdown)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Emergency info */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center space-x-1 mb-1">
                <MapPin className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-800">Location Shared</span>
              </div>
              <div className="text-gray-600">GPS coordinates sent</div>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center space-x-1 mb-1">
                <Phone className="w-4 h-4 text-gray-600" />
                <span className="font-medium text-gray-800">Emergency Line</span>
              </div>
              <div className="text-gray-600">Police: 100 | Medical: 108</div>
            </div>
          </div>

          {/* Cancel button for demo */}
          {emergencyStatus !== 'sending' && (
            <button
              onClick={() => {
                setIsActivated(false)
                setEmergencyStatus('idle')
                setResponseTime(null)
                setCountdown(0)
              }}
              className="w-full py-2 px-4 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel Alert (Demo Only)
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default PanicButton
