import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  AlertTriangle, 
  Shield, 
  Eye,
  LogOut,
  Settings,
  Bell,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Phone,
  UserCog
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import UserManagement from './UserManagement';
import AdvancedSafetyMonitoring from './AdvancedSafetyMonitoring';
import AnalyticsDashboard from './AnalyticsDashboard';

// Mock data - replace with real API calls
const mockTourists = [
  {
    id: 'TST-001234',
    name: 'John Doe',
    location: 'Times Square, NYC',
    safetyScore: 92,
    status: 'safe',
    lastSeen: '2 mins ago',
    emergencyContact: '+1-555-0123'
  },
  {
    id: 'TST-001235',
    name: 'Jane Smith',
    location: 'Central Park, NYC',
    safetyScore: 78,
    status: 'caution',
    lastSeen: '5 mins ago',
    emergencyContact: '+1-555-0124'
  },
  {
    id: 'TST-001236',
    name: 'Mike Johnson',
    location: 'Brooklyn Bridge',
    safetyScore: 45,
    status: 'alert',
    lastSeen: '1 min ago',
    emergencyContact: '+1-555-0125'
  },
  {
    id: 'TST-001237',
    name: 'Sarah Wilson',
    location: 'High Line Park',
    safetyScore: 88,
    status: 'safe',
    lastSeen: '3 mins ago',
    emergencyContact: '+1-555-0126'
  }
];

const AdminDashboard: React.FC = () => {
  const { user, logout, hasPermission } = useAuth();
  const [tourists] = useState(mockTourists);
  const [selectedTourist, setSelectedTourist] = useState<string | null>(null);
  const [activeAlerts] = useState(3);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'monitoring' | 'analytics'>('dashboard');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-400 bg-green-500/20';
      case 'caution': return 'text-yellow-400 bg-yellow-500/20';
      case 'alert': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const handleEmergencyResponse = (touristId: string) => {
    // Simulate emergency response
    alert(`Emergency response initiated for ${touristId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-xl border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-8 h-8 text-blue-400" />
                <h1 className="text-xl font-bold text-white">Tourist Safety Admin</h1>
              </div>
              {activeAlerts > 0 && (
                <div className="flex items-center space-x-1 bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm">
                  <Bell className="w-4 h-4" />
                  <span>{activeAlerts} Active Alerts</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-white font-medium">{user?.username}</div>
                <div className="text-slate-400 text-sm capitalize">{user?.role}</div>
              </div>
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-1 mb-8 bg-white/10 backdrop-blur-xl rounded-xl p-1 border border-white/20 w-fit">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === 'dashboard'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Overview</span>
          </button>
          
          <button
            onClick={() => setActiveTab('monitoring')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === 'monitoring'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Live Monitoring</span>
          </button>
          
          {hasPermission('view_analytics') && (
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === 'analytics'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Analytics</span>
            </button>
          )}
          
          {hasPermission('manage_tourists') && (
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === 'users'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <UserCog className="w-4 h-4" />
              <span>User Management</span>
            </button>
          )}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'users' ? (
          <UserManagement />
        ) : activeTab === 'monitoring' ? (
          <AdvancedSafetyMonitoring />
        ) : activeTab === 'analytics' ? (
          <AnalyticsDashboard />
        ) : (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Tourists</p>
                <p className="text-2xl font-bold text-white">{tourists.length}</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Safe Status</p>
                <p className="text-2xl font-bold text-green-400">
                  {tourists.filter(t => t.status === 'safe').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Need Attention</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {tourists.filter(t => t.status === 'caution').length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Critical Alerts</p>
                <p className="text-2xl font-bold text-red-400">
                  {tourists.filter(t => t.status === 'alert').length}
                </p>
              </div>
              <XCircle className="w-8 h-8 text-red-400" />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tourist List */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
              <div className="p-6 border-b border-white/20">
                <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Active Tourists</span>
                </h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {tourists.map((tourist) => (
                    <div
                      key={tourist.id}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedTourist === tourist.id
                          ? 'bg-blue-500/20 border-blue-500/50'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                      onClick={() => setSelectedTourist(tourist.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                            {tourist.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h3 className="text-white font-medium">{tourist.name}</h3>
                            <p className="text-slate-400 text-sm">ID: {tourist.id}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              <span className="text-slate-400 text-sm">{tourist.location}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tourist.status)}`}>
                            {tourist.status.toUpperCase()}
                          </div>
                          <div className={`text-lg font-bold mt-1 ${getScoreColor(tourist.safetyScore)}`}>
                            {tourist.safetyScore}%
                          </div>
                          <div className="text-slate-400 text-xs flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{tourist.lastSeen}</span>
                          </div>
                        </div>
                      </div>
                      
                      {tourist.status === 'alert' && (
                        <div className="mt-3 pt-3 border-t border-red-500/20">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEmergencyResponse(tourist.id);
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2"
                          >
                            <Phone className="w-4 h-4" />
                            <span>Emergency Response</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Selected Tourist Details */}
            {selectedTourist && (
              <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
                <h3 className="text-lg font-bold text-white mb-4">Tourist Details</h3>
                {(() => {
                  const tourist = tourists.find(t => t.id === selectedTourist);
                  if (!tourist) return null;
                  
                  return (
                    <div className="space-y-4">
                      <div>
                        <p className="text-slate-400 text-sm">Name</p>
                        <p className="text-white font-medium">{tourist.name}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Current Location</p>
                        <p className="text-white">{tourist.location}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Safety Score</p>
                        <p className={`text-xl font-bold ${getScoreColor(tourist.safetyScore)}`}>
                          {tourist.safetyScore}%
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Emergency Contact</p>
                        <p className="text-white">{tourist.emergencyContact}</p>
                      </div>
                      <div className="pt-4 border-t border-white/10">
                        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-all">
                          View Full Profile
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {hasPermission('view_analytics') && (
                  <button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-2 px-4 rounded-lg transition-all flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>View Analytics</span>
                  </button>
                )}
                {hasPermission('manage_system') && (
                  <button className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-2 px-4 rounded-lg transition-all flex items-center space-x-2">
                    <Settings className="w-4 h-4" />
                    <span>System Settings</span>
                  </button>
                )}
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 px-4 rounded-lg transition-all flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>Live Map View</span>
                </button>
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
