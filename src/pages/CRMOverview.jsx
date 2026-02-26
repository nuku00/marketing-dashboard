import { LifeBuoy, ArrowRight } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

function CRMOverview() {
  // Mini-Chart Daten für die Linien
  const miniChartData = [
    { v: 28 }, { v: 30 }, { v: 29 }, { v: 32 }, { v: 31 }, { v: 33 }
  ]

  // Alle 4 Subscription-Typen
  const subscriptions = [
    {
      title: 'Paid Subscription',
      subtitle: 'Yearly',
      metrics: [
        { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', positive: true },
        { label: 'Activation Rate', value: '19%', change: '+6% to 2025', positive: true },
        { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', positive: true },
        // label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', positive: true },
        { label: 'Churned Rate', value: '4%', change: '-5% to 2025', positive: true }
      ]
    },
    {
      title: 'Paid Subscription',
      subtitle: 'Monthly',
      metrics: [
        { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', positive: true },
        { label: 'Activation Rate', value: '19%', change: '+6% to 2025', positive: true },
        { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', positive: true },
       // { label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', positive: true },
        { label: 'Churned Rate', value: '4%', change: '-5% to 2025', positive: true }
      ]
    },
    {
      title: 'Trial',
      subtitle: '',
      metrics: [
        { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', positive: true },
        { label: 'Activation Rate', value: '19%', change: '+6% to 2025', positive: true },
        { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', positive: true },
       // { label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', positive: true },
        { label: 'Churned Rate', value: '4%', change: '-5% to 2025', positive: true }
      ]
    },
    {
      title: 'Free',
      subtitle: '',
      metrics: [
        { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', positive: true },
        { label: 'Activation Rate', value: '19%', change: '+6% to 2025', positive: true },
        { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', positive: true },
       // { label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', positive: true },
        { label: 'Churned Rate', value: '4%', change: '-5% to 2025', positive: true }
      ]
    }
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <LifeBuoy className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">CRM Lifecycle</h1>
      </div>

      {/* Subscription Cards */}
      {subscriptions.map((sub, idx) => (
        <div key={idx} className="bg-white rounded-lg shadow">
          <div className="p-6">
            {/* Card Title */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800">{sub.title}</h2>
              {sub.subtitle && <p className="text-sm text-gray-500">{sub.subtitle}</p>}
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-5 gap-6 mb-6">
              {sub.metrics.map((metric, i) => (
                <div key={i} className="space-y-1">
                  {/* Label */}
                  <p className="text-xs text-gray-500">{metric.label}</p>
                  
                  {/* Value */}
                  <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
                  
                  {/* Change */}
                  <p className={`text-xs ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </p>
                  
                  {/* Mini Chart */}
                  <div className="pt-2">
                    <ResponsiveContainer width="100%" height={40}>
                      <LineChart data={miniChartData}>
                        <Line 
                          type="monotone" 
                          dataKey="v" 
                          stroke="#3B82F6" 
                          strokeWidth={2} 
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ))}
            </div>

            {/* View Journeys Button 
            <div className="text-center pt-4 border-t border-gray-200">
              <button className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 inline-flex items-center gap-2 transition-colors">
                View Journeys
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>*/}
          </div>
        </div>
      ))}
    </div>
  )
}

export default CRMOverview