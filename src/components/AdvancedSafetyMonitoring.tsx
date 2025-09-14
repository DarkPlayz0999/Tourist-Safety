import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  TrendingUp, 
  Users,
  Activity,
  Clock,
  Zap,
  Shield,
  Navigation,
  ThermometerSun,
  CloudRain
} from 'lucide-react';

interface SafetyAlert {
  id: string;
  type: 'weather' | 'crime' | 'crowd' | 'traffic' | 'health';
  level: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  description: string;
  timestamp: string;
  affectedTourists: number;
}

interface SafetyPrediction {
  location: string;
  riskScore: number;
  factors: string[];
  recommendation: string;
  confidence: number;
}

const AdvancedSafetyMonitoring: React.FC = () => {
  const [realTimeAlerts, setRealTimeAlerts] = useState<SafetyAlert[]>([
    {
      id: '1',
      type: 'weather',
      level: 'high',
      location: 'Central Park Area',
      description: 'Severe thunderstorm warning - avoid outdoor activities',
      timestamp: '2 mins ago',
      affectedTourists: 23
    },
    {
      id: '2',
      type: 'crowd',
      level: 'medium',
      location: 'Times Square',
      description: 'High crowd density detected - increased risk of pickpocketing',
      timestamp: '5 mins ago',
      affectedTourists: 67
    },
    {
      id: '3',
      type: 'crime',
      level: 'critical',
      location: 'Brooklyn Bridge',
      description: 'Police incident reported - area temporarily restricted',
      timestamp: '8 mins ago',
      affectedTourists: 12
    }
  ]);

  const [predictions] = useState<SafetyPrediction[]>([
    {
      location: 'Financial District',
      riskScore: 15,
      factors: ['Low crime rate', 'Good lighting', 'Police presence'],
      recommendation: 'Safe for evening activities',
      confidence: 92
    },
    {
      location: 'East Village',
      riskScore: 45,
      factors: ['Nightlife area', 'Increased foot traffic', 'Some theft reports'],
      recommendation: 'Stay in groups, avoid late hours',
      confidence: 78
    },
    {
      location: 'Harlem',
      riskScore: 72,
      factors: ['Recent incidents', 'Poor lighting', 'Limited police patrol'],
      recommendation: 'Avoid after dark, use guided tours only',
      confidence: 85
    }
  ]);

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'high': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'critical': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'weather': return <ThermometerSun className="w-4 h-4" />;
      case 'crime': return <Shield className="w-4 h-4" />;
      case 'crowd': return <Users className="w-4 h-4" />;
      case 'traffic': return <Navigation className="w-4 h-4" />;
      case 'health': return <Activity className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getRiskColor = (score: number) => {
    if (score <= 30) return 'text-green-400';
    if (score <= 60) return 'text-yellow-400';
    if (score <= 80) return 'text-orange-400';
    return 'text-red-400';
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new alert
      if (Math.random() > 0.8) {
        const newAlert: SafetyAlert = {
          id: Date.now().toString(),
          type: ['weather', 'crime', 'crowd', 'traffic', 'health'][Math.floor(Math.random() * 5)] as any,
          level: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)] as any,
          location: ['Times Square', 'Central Park', 'Brooklyn Bridge', 'Wall Street'][Math.floor(Math.random() * 4)],
          description: 'Automated alert - AI system detected anomaly',
          timestamp: 'Just now',
          affectedTourists: Math.floor(Math.random() * 50) + 1
        };
        
        setRealTimeAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Advanced Safety Monitoring</h2>
        <p className="text-slate-400">AI-powered real-time safety analysis and predictions</p>
      </div>

      {/* Real-time Safety Alerts */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>Real-time Safety Alerts</span>
            </h3>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live Monitoring</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {realTimeAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${getAlertColor(alert.level)}`}>
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-white font-medium">{alert.location}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getAlertColor(alert.level)}`}>
                          {alert.level.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm mb-2">{alert.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-slate-400">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{alert.timestamp}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{alert.affectedTourists} tourists affected</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                    Take Action
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
        <div className="p-6 border-b border-white/20">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            <span>AI Safety Predictions</span>
          </h3>
          <p className="text-slate-400 text-sm mt-1">Machine learning risk assessment for popular locations</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {predictions.map((prediction, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-medium">{prediction.location}</h4>
                  <div className="flex items-center space-x-1">
                    <span className={`text-lg font-bold ${getRiskColor(prediction.riskScore)}`}>
                      {prediction.riskScore}%
                    </span>
                    <span className="text-xs text-slate-400">risk</span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        prediction.riskScore <= 30 ? 'bg-green-400' :
                        prediction.riskScore <= 60 ? 'bg-yellow-400' :
                        prediction.riskScore <= 80 ? 'bg-orange-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${prediction.riskScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="text-xs text-slate-400">Key Factors:</div>
                  <div className="flex flex-wrap gap-1">
                    {prediction.factors.map((factor, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-white/10 rounded-full text-xs text-slate-300"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-slate-300 mb-3">
                  <strong>Recommendation:</strong> {prediction.recommendation}
                </div>

                <div className="text-xs text-slate-400">
                  Confidence: {prediction.confidence}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weather Integration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
            <CloudRain className="w-5 h-5 text-blue-400" />
            <span>Weather Safety Alerts</span>
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
              <div>
                <div className="text-yellow-400 font-medium">Thunderstorm Warning</div>
                <div className="text-sm text-slate-300">Central Park area - next 2 hours</div>
              </div>
              <div className="text-2xl">⛈️</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
              <div>
                <div className="text-blue-400 font-medium">Heavy Rain Alert</div>
                <div className="text-sm text-slate-300">Downtown area - 4-6 PM</div>
              </div>
              <div className="text-2xl">🌧️</div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
            <Activity className="w-5 h-5 text-green-400" />
            <span>System Health</span>
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">GPS Tracking</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-green-400 text-sm">Operational</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Emergency Services</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-green-400 text-sm">Connected</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-slate-300">AI Monitoring</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Active</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Database Sync</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-yellow-400 text-sm">Syncing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSafetyMonitoring;
