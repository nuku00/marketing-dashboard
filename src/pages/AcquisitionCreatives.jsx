import { TrendingUp } from 'lucide-react'
import { creativeData } from '../data/mockData'

function AcquisitionCreatives() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">Acquisition - Creatives</h1>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {creativeData.map((creative, i) => (
          <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="relative">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">● Evergreen</span>
              </div>
              <div className="w-full h-48 bg-gradient-to-br from-purple-900 via-purple-600 to-cyan-400 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl mb-2">👤</div>
                  <p className="text-sm font-bold">CREATIVE</p>
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between mb-3">
                <div>
                  <p className="text-xs text-gray-500">Spend</p>
                  <p className="font-semibold">{creative.spend}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Install Rate</p>
                  <p className="font-semibold">{creative.installRate}</p>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">CPI</span>
                  <span>{creative.cpi}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">CPT</span>
                  <span>{creative.cpt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Test Results</span>
                  <span>{creative.testResults}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AcquisitionCreatives