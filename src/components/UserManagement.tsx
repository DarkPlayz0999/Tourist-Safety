import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Filter,
  X,
  Save,
  MapPin,
  Phone,
  Mail,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Tourist {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  safetyScore: number;
  status: 'safe' | 'caution' | 'alert';
  lastSeen: string;
  emergencyContact: string;
  registrationDate: string;
  nationality: string;
  passportNumber: string;
  hotelAddress: string;
  groupSize: number;
}

// Extended mock data with more tourist details
const initialTourists: Tourist[] = [
  {
    id: 'TST-001234',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-555-0123',
    location: 'Times Square, NYC',
    safetyScore: 92,
    status: 'safe',
    lastSeen: '2 mins ago',
    emergencyContact: '+1-555-0123',
    registrationDate: '2025-09-10',
    nationality: 'USA',
    passportNumber: 'US123456789',
    hotelAddress: 'Marriott Times Square',
    groupSize: 2
  },
  {
    id: 'TST-001235',
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    phone: '+1-555-0124',
    location: 'Central Park, NYC',
    safetyScore: 78,
    status: 'caution',
    lastSeen: '5 mins ago',
    emergencyContact: '+1-555-0124',
    registrationDate: '2025-09-09',
    nationality: 'Canada',
    passportNumber: 'CA987654321',
    hotelAddress: 'Plaza Hotel',
    groupSize: 1
  },
  {
    id: 'TST-001236',
    name: 'Mike Johnson',
    email: 'mike.johnson@email.com',
    phone: '+1-555-0125',
    location: 'Brooklyn Bridge',
    safetyScore: 45,
    status: 'alert',
    lastSeen: '1 min ago',
    emergencyContact: '+1-555-0125',
    registrationDate: '2025-09-11',
    nationality: 'UK',
    passportNumber: 'GB456789123',
    hotelAddress: 'Brooklyn Inn',
    groupSize: 4
  }
];

const UserManagement: React.FC = () => {
  const { hasPermission } = useAuth();
  const [tourists, setTourists] = useState<Tourist[]>(initialTourists);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'safe' | 'caution' | 'alert'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTourist, setEditingTourist] = useState<Tourist | null>(null);
  const [touristToDelete, setTouristToDelete] = useState<string | null>(null);

  // Filter tourists based on search and status
  const filteredTourists = tourists.filter(tourist => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tourist.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'caution': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'alert': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const handleAddTourist = (newTourist: Omit<Tourist, 'id'>) => {
    const id = `TST-${String(Date.now()).slice(-6)}`;
    setTourists(prev => [...prev, { ...newTourist, id }]);
    setIsAddModalOpen(false);
  };

  const handleEditTourist = (updatedTourist: Tourist) => {
    setTourists(prev => prev.map(t => t.id === updatedTourist.id ? updatedTourist : t));
    setEditingTourist(null);
  };

  const handleDeleteTourist = (id: string) => {
    setTourists(prev => prev.filter(t => t.id !== id));
    setTouristToDelete(null);
  };

  const canManageTourists = hasPermission('manage_tourists');

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">User Management</h2>
          <p className="text-slate-400">Manage tourist registrations and data</p>
        </div>
        
        {canManageTourists && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Tourist</span>
          </button>
        )}
      </div>

      {/* Search and Filter Controls */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-white/5 border border-white/20 rounded-lg text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="safe">Safe</option>
              <option value="caution">Caution</option>
              <option value="alert">Alert</option>
            </select>
          </div>
        </div>
        
        <div className="mt-3 text-sm text-slate-400">
          Showing {filteredTourists.length} of {tourists.length} tourists
        </div>
      </div>

      {/* Tourist Table */}
      <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/20">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Tourist</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Contact</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Location</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Safety Score</th>
                {canManageTourists && <th className="text-left px-6 py-4 text-sm font-medium text-slate-300">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTourists.map((tourist) => (
                <tr key={tourist.id} className="border-b border-white/10 hover:bg-white/5">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {tourist.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-white font-medium">{tourist.name}</div>
                        <div className="text-slate-400 text-sm">{tourist.id}</div>
                        <div className="text-slate-400 text-xs">{tourist.nationality}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-sm text-slate-300">
                        <Mail className="w-3 h-3" />
                        <span>{tourist.email}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-slate-300">
                        <Phone className="w-3 h-3" />
                        <span>{tourist.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1 text-sm text-slate-300">
                      <MapPin className="w-3 h-3" />
                      <span>{tourist.location}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{tourist.lastSeen}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(tourist.status)}`}>
                      {tourist.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`text-lg font-bold ${
                        tourist.safetyScore >= 80 ? 'text-green-400' :
                        tourist.safetyScore >= 60 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {tourist.safetyScore}%
                      </div>
                      {tourist.safetyScore < 60 && (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  </td>
                  {canManageTourists && (
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setEditingTourist(tourist)}
                          className="p-1.5 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all"
                          title="Edit Tourist"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setTouristToDelete(tourist.id)}
                          className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
                          title="Delete Tourist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTourists.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">No tourists found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Add/Edit Tourist Modal */}
      {(isAddModalOpen || editingTourist) && (
        <TouristModal
          tourist={editingTourist}
          isOpen={isAddModalOpen || !!editingTourist}
          onClose={() => {
            setIsAddModalOpen(false);
            setEditingTourist(null);
          }}
          onSave={editingTourist ? handleEditTourist : handleAddTourist}
        />
      )}

      {/* Delete Confirmation Modal */}
      {touristToDelete && (
        <DeleteConfirmationModal
          touristId={touristToDelete}
          touristName={tourists.find(t => t.id === touristToDelete)?.name || ''}
          onConfirm={() => handleDeleteTourist(touristToDelete)}
          onCancel={() => setTouristToDelete(null)}
        />
      )}
    </div>
  );
};

// Tourist Add/Edit Modal Component
interface TouristModalProps {
  tourist?: Tourist | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (tourist: any) => void;
}

const TouristModal: React.FC<TouristModalProps> = ({ tourist, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: tourist?.name || '',
    email: tourist?.email || '',
    phone: tourist?.phone || '',
    location: tourist?.location || '',
    emergencyContact: tourist?.emergencyContact || '',
    nationality: tourist?.nationality || '',
    passportNumber: tourist?.passportNumber || '',
    hotelAddress: tourist?.hotelAddress || '',
    groupSize: tourist?.groupSize || 1,
    status: tourist?.status || 'safe',
    safetyScore: tourist?.safetyScore || 85
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      registrationDate: tourist?.registrationDate || new Date().toISOString().split('T')[0],
      lastSeen: tourist?.lastSeen || 'Just now',
      id: tourist?.id
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">
              {tourist ? 'Edit Tourist' : 'Add New Tourist'}
            </h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Nationality</label>
              <input
                type="text"
                value={formData.nationality}
                onChange={(e) => setFormData(prev => ({ ...prev, nationality: e.target.value }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Passport Number</label>
              <input
                type="text"
                value={formData.passportNumber}
                onChange={(e) => setFormData(prev => ({ ...prev, passportNumber: e.target.value }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Group Size</label>
              <input
                type="number"
                min="1"
                value={formData.groupSize}
                onChange={(e) => setFormData(prev => ({ ...prev, groupSize: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="safe">Safe</option>
                <option value="caution">Caution</option>
                <option value="alert">Alert</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Safety Score</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.safetyScore}
                onChange={(e) => setFormData(prev => ({ ...prev, safetyScore: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Current Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Hotel Address</label>
            <textarea
              value={formData.hotelAddress}
              onChange={(e) => setFormData(prev => ({ ...prev, hotelAddress: e.target.value }))}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Emergency Contact</label>
            <input
              type="tel"
              value={formData.emergencyContact}
              onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
              className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{tourist ? 'Update' : 'Create'} Tourist</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Delete Confirmation Modal
interface DeleteConfirmationModalProps {
  touristId: string;
  touristName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  touristId,
  touristName,
  onConfirm,
  onCancel
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl border border-white/20 w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Delete Tourist</h3>
              <p className="text-slate-400 text-sm">This action cannot be undone</p>
            </div>
          </div>

          <p className="text-slate-300 mb-6">
            Are you sure you want to delete <strong>{touristName}</strong> ({touristId})?
            All associated data will be permanently removed.
          </p>

          <div className="flex justify-end space-x-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-slate-300 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              Delete Tourist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
