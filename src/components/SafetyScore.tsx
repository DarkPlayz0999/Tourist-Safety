import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Minus, Shield, AlertTriangle, CheckCircle } from 'lucide-react'

interface SafetyScoreProps {
  score: number
}

const SafetyScore = ({ score }: SafetyScoreProps) => {
  const [previousScore, setPreviousScore] = useState(score)
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable')

  useEffect(() => {
    if (score > previousScore) {
      setTrend('up')
    } else if (score < previousScore) {
      setTrend('down')
    } else {
      setTrend('stable')
    }
    setPreviousScore(score)
  }, [score, previousScore])

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBackground = (score: number) => {
    if (score >= 80) return 'text-green-600 border-green-600 bg-green-50'
    if (score >= 60) return 'text-yellow-600 border-yellow-600 bg-yellow-50'
    return 'text-red-600 border-red-600 bg-red-50'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'SAFE ZONE'
    if (score >= 60) return 'MODERATE'
    return 'CAUTION'
  }

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="w-5 h-5 text-green-600" />
    if (score >= 60) return <Shield className="w-5 h-5 text-yellow-600" />
    return <AlertTriangle className="w-5 h-5 text-red-600" />
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />
      default: return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <section className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-lg border border-slate-200 p-4 relative overflow-hidden">
      {/* Professional background */}
      <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
        <div className="text-5xl text-gray-400">📊</div>
      </div>
      
      <div className="flex items-center space-x-4 relative z-10">
        <div className="flex-shrink-0">
          <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center relative shadow-lg ${getScoreBackground(score)} ${score >= 80 ? 'safety-pulse' : ''}`}>
            <span className={`text-2xl font-bold drop-shadow-sm ${getScoreColor(score)}`}>
              {score}
            </span>
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-md">
              {getTrendIcon()}
            </div>
            {/* Safety ring indicator */}
            <div className="absolute inset-0 rounded-full border-2 border-white/30"></div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h2 className="text-lg font-semibold text-gray-900">SAFETY</h2>
            {getScoreIcon(score)}
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">SCORE</h2>
          <div className="flex items-center space-x-2 mb-2">
            <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm ${getScoreBackground(score)}`}>
              🛡️ {getScoreLabel(score)}
            </span>
          </div>
          
          {/* Professional safety features */}
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div className="flex items-center space-x-1">
              <span className="text-xs">📍</span>
              <span className="text-xs text-gray-600">Tracked Area</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs">👮</span>
              <span className="text-xs text-gray-600">Monitored</span>
            </div>
          </div>
          
          <div className="text-xs text-gray-500 flex items-center space-x-1">
            <span>🕒</span>
            <span>Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SafetyScore
