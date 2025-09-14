import { useState } from 'react'
import { QrCode, Eye, EyeOff, Shield } from 'lucide-react'

const DigitalIdCard = () => {
  const [showDetails, setShowDetails] = useState(false)
  const [touristData] = useState({
    id: 'TST-2025-001234',
    name: 'John Doe',
    nationality: 'United States',
    validUntil: '2025-09-18',
    issueDate: '2025-09-11',
    verificationStatus: 'Verified'
  })

  return (
    <section className="bg-gradient-to-r from-white to-gray-50 rounded-xl shadow-lg border border-gray-200 p-4 relative overflow-hidden">
      {/* Professional pattern background */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
        <div className="text-6xl text-gray-400">�</div>
      </div>
      
      <div className="flex items-center space-x-4 relative z-10">
        <div className="flex-shrink-0">
          <div className="w-16 h-12 bg-gradient-to-br from-slate-700 via-gray-800 to-slate-900 rounded-lg border-2 border-white shadow-lg flex items-center justify-center relative">
            <QrCode className="w-8 h-8 text-white drop-shadow-sm" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
              <Shield className="w-3 h-3 text-white" />
            </div>
            {/* Verification badge */}
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">✓</span>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-lg font-semibold text-gray-900">DIGITAL ID</h2>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              {showDetails ? <EyeOff className="w-4 h-4 text-gray-500" /> : <Eye className="w-4 h-4 text-gray-500" />}
            </button>
          </div>
          {showDetails ? (
            <div className="space-y-1 text-xs text-gray-600">
              <div>ID: {touristData.id}</div>
              <div>Name: {touristData.name}</div>
              <div>Valid until: {touristData.validUntil}</div>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="h-2 bg-gray-200 rounded-full w-full"></div>
              <div className="h-2 bg-gray-200 rounded-full w-4/5"></div>
              <div className="h-2 bg-gray-200 rounded-full w-3/5"></div>
            </div>
          )}
          <div className="mt-2 flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-700 font-semibold">🔐 Blockchain Verified</span>
            </div>
          </div>
          
          {/* Professional safety indicator */}
          <div className="mt-1 flex items-center space-x-2">
            <div className="flex items-center space-x-1 bg-slate-100 px-2 py-1 rounded-full">
              <span className="text-xs text-slate-700 font-medium">🛡️ Security Protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DigitalIdCard
