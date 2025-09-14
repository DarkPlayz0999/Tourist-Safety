import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MapPin, 
  Download,
  Filter,
  AlertTriangle,
  Shield,
  Clock,
  Target,
  Globe,
  Activity
} from 'lucide-react';

interface AnalyticsData {
  totalTourists: number;
  safetyIncidents: number;
  emergencyResponses: number;
  averageSafetyScore: number;
  topLocations: Array<{ name: string; count: number; safetyScore: number }>;
  monthlyTrends: Array<{ month: string; tourists: number; incidents: number }>;
  nationalityBreakdown: Array<{ country: string; count: number; percentage: number }>;
  responseTimeStats: {
    average: number;
    fastest: number;
    slowest: number;
  };
}

const AnalyticsDashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  
  const analyticsData: AnalyticsData = {
    totalTourists: 1247,
    safetyIncidents: 23,
    emergencyResponses: 8,
    averageSafetyScore: 84.2,
    topLocations: [
      { name: 'Times Square', count: 342, safetyScore: 89 },
      { name: 'Central Park', count: 298, safetyScore: 92 },
      { name: 'Brooklyn Bridge', count: 187, safetyScore: 76 },
      { name: 'Wall Street', count: 156, safetyScore: 88 },
      { name: 'High Line', count: 134, safetyScore: 91 }
    ],
    monthlyTrends: [
      { month: 'Jan', tourists: 890, incidents: 12 },
      { month: 'Feb', tourists: 1020, incidents: 8 },
      { month: 'Mar', tourists: 1150, incidents: 15 },
      { month: 'Apr', tourists: 1300, incidents: 6 },
      { month: 'May', tourists: 1247, incidents: 23 },
      { month: 'Jun', tourists: 1180, incidents: 18 }
    ],
    nationalityBreakdown: [
      { country: 'USA', count: 423, percentage: 33.9 },
      { country: 'Canada', count: 298, percentage: 23.9 },
      { country: 'UK', count: 187, percentage: 15.0 },
      { country: 'Germany', count: 156, percentage: 12.5 },
      { country: 'France', count: 134, percentage: 10.7 },
      { country: 'Others', count: 49, percentage: 3.9 }
    ],
    responseTimeStats: {
      average: 4.2,
      fastest: 1.8,
      slowest: 12.5
    }
  };

  const exportReport = () => {
    // Simulate report export
    alert('Analytics report exported to CSV');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics Dashboard</h2>
          <p className="text-slate-400">Comprehensive safety and tourism insights</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as any)}
              className="bg-white/10 border border-white/20 rounded-lg text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
          </div>
          
          <button
            onClick={exportReport}
            className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{analyticsData.totalTourists.toLocaleString()}</div>
          <div className="text-slate-400 text-sm">Total Tourists</div>
          <div className="text-green-400 text-xs mt-2">+12% from last period</div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
            </div>
            <TrendingUp className="w-5 h-5 text-red-400 rotate-180" />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{analyticsData.safetyIncidents}</div>
          <div className="text-slate-400 text-sm">Safety Incidents</div>
          <div className="text-red-400 text-xs mt-2">+3 from last period</div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-red-400" />
            </div>
            <Activity className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{analyticsData.emergencyResponses}</div>
          <div className="text-slate-400 text-sm">Emergency Responses</div>
          <div className="text-blue-400 text-xs mt-2">Avg response: {analyticsData.responseTimeStats.average}min</div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <Target className="w-6 h-6 text-green-400" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white mb-1">{analyticsData.averageSafetyScore}%</div>
          <div className="text-slate-400 text-sm">Avg Safety Score</div>
          <div className="text-green-400 text-xs mt-2">+2.1% improvement</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tourist Trends Chart */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <span>Tourist & Incident Trends</span>
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analyticsData.monthlyTrends.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="w-12 text-slate-400 text-sm">{data.month}</div>
                  <div className="flex-1 mx-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-white/20 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(data.tourists / 1300) * 100}%` }}
                        ></div>
                      </div>
                      <div className="w-16 text-right text-white text-sm">{data.tourists}</div>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex-1 bg-white/20 rounded-full h-1">
                        <div
                          className="bg-red-400 h-1 rounded-full"
                          style={{ width: `${(data.incidents / 25) * 100}%` }}
                        ></div>
                      </div>
                      <div className="w-16 text-right text-red-400 text-xs">{data.incidents} inc</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center space-x-6 text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Tourists</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <span>Incidents</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Locations */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-green-400" />
              <span>Top Tourist Locations</span>
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analyticsData.topLocations.map((location, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-white font-medium">{location.name}</div>
                      <div className="text-slate-400 text-sm">{location.count} visits</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      location.safetyScore >= 90 ? 'text-green-400' :
                      location.safetyScore >= 80 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {location.safetyScore}%
                    </div>
                    <div className="text-xs text-slate-400">safety</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nationality Breakdown */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Globe className="w-5 h-5 text-blue-400" />
              <span>Tourist Origins</span>
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {analyticsData.nationalityBreakdown.map((country, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="text-lg">{
                      country.country === 'USA' ? '🇺🇸' :
                      country.country === 'Canada' ? '🇨🇦' :
                      country.country === 'UK' ? '🇬🇧' :
                      country.country === 'Germany' ? '🇩🇪' :
                      country.country === 'France' ? '🇫🇷' : '🌍'
                    }</div>
                    <span className="text-white text-sm">{country.country}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{country.count}</div>
                    <div className="text-slate-400 text-xs">{country.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Response Time Stats */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Clock className="w-5 h-5 text-orange-400" />
              <span>Response Times</span>
            </h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Average Response</span>
              <span className="text-white font-bold">{analyticsData.responseTimeStats.average} min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Fastest Response</span>
              <span className="text-green-400 font-bold">{analyticsData.responseTimeStats.fastest} min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Slowest Response</span>
              <span className="text-red-400 font-bold">{analyticsData.responseTimeStats.slowest} min</span>
            </div>
            <div className="pt-3 border-t border-white/20">
              <div className="text-xs text-slate-400 mb-2">Response Time Distribution</div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-400 w-16">0-3 min</span>
                  <div className="flex-1 bg-white/20 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <span className="text-xs text-white">65%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-400 w-16">3-7 min</span>
                  <div className="flex-1 bg-white/20 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                  <span className="text-xs text-white">25%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-400 w-16">7+ min</span>
                  <div className="flex-1 bg-white/20 rounded-full h-2">
                    <div className="bg-red-400 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                  <span className="text-xs text-white">10%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Improvements */}
        <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span>Safety Improvements</span>
            </h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="p-3 bg-green-500/20 rounded-lg border border-green-500/30">
              <div className="text-green-400 font-medium text-sm">Response Time</div>
              <div className="text-white text-lg font-bold">-23%</div>
              <div className="text-green-300 text-xs">Faster emergency response</div>
            </div>
            
            <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
              <div className="text-blue-400 font-medium text-sm">Safety Score</div>
              <div className="text-white text-lg font-bold">+2.1%</div>
              <div className="text-blue-300 text-xs">Overall improvement</div>
            </div>
            
            <div className="p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
              <div className="text-purple-400 font-medium text-sm">Prevention</div>
              <div className="text-white text-lg font-bold">-15%</div>
              <div className="text-purple-300 text-xs">Fewer incidents</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
