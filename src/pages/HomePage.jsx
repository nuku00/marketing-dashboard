import { TrendingUp, ArrowRight } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { funnelMetrics, insights } from '../data/mockData'

function HomePage() {
  const miniChartData = [
    { value: 20 }, { value: 25 }, { value: 22 }, { value: 28 }, { value: 26 }, { value: 30 }
  ]

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-2 mb-6">
          {/* <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">Home</h1> */}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-1">North Star Objective</h2>
        <p className="text-sm text-gray-500 mb-6">Trial → Purchase CVR</p>
        
        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-sm text-gray-600">Current:</span>
            <span className="text-2xl font-bold text-orange-500">12%</span>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-sm text-gray-600">Goal:</span>
            <span className="text-lg font-semibold text-green-600">18%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '67%' }}></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">67% to goal</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-6">Performance Summary</h2>
        <div className="grid grid-cols-6 gap-4">
          {funnelMetrics.map((metric, i) => (
            <div key={i}>
              <p className="text-xs text-gray-500 mb-1">{metric.label}</p>
              <p className="text-xl font-bold text-gray-800 mb-1">{metric.value}</p>
              <p className="text-xs text-green-600 mb-3">{metric.change}</p>
              <ResponsiveContainer width="100%" height={40}>
                <LineChart data={miniChartData}>
                  <Line type="monotone" dataKey="value" stroke={metric.color} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Smart Insights</h2>
        <div className="space-y-3">
          {insights.map((insight, i) => (
            <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm text-gray-700">{insight.text}</p>
                <p className="text-xs text-gray-500 mt-1">Improving by 3% = $73K ARR</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${insight.color}`}>
                  {insight.status}
                </span>
                {/*<ArrowRight className="w-5 h-5 text-gray-400" />*/}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          {/*<button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center gap-2">
            View Experiments
            <ArrowRight className="w-4 h-4" />
          </button> */}
        </div>
      </div>
    </div>
  )
}

export default HomePage