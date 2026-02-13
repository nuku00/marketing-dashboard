import { LifeBuoy, ArrowRight } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { metricCardData } from '../data/mockData'

function CRMLifecycle() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <LifeBuoy className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">CRM Lifecycle</h1>
      </div>

      {['Paid Subscription Yearly', 'Paid Subscription Monthly', 'Trial', 'Free'].map((title, idx) => (
        <div key={idx} className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-6">{title}</h2>
          <div className="grid grid-cols-5 gap-6 mb-6">
            {metricCardData.map((metric, i) => (
              <div key={i}>
                <p className="text-xs text-gray-500 mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800 mb-1">{metric.value}</p>
                <p className="text-xs text-green-600 mb-3">{metric.change}</p>
                <ResponsiveContainer width="100%" height={40}>
                  <LineChart data={[{v:20},{v:25},{v:22},{v:28},{v:26},{v:30}]}>
                    <Line type="monotone" dataKey="v" stroke={metric.chartColor} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>
          <div className="text-center">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center gap-2">
              View Journeys
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default CRMLifecycle