import { LifeBuoy, Users, ChevronDown, ArrowRight } from 'lucide-react'
import { journeyData } from '../data/mockData'

function CRMJourneys() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-2 mb-6">
        <LifeBuoy className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">CRM Lifecycle</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Journeys</h2>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-semibold flex items-center gap-2">
                Listener_Onboarding_v1
                <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded">LIVE</span>
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Key Metric: onboarding_complete = 70%<br/>
                Secondary Metric: first_listen_within_1_day = 83%
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Duration: 1 Week</p>
              <p className="text-sm text-gray-500">Entry Criterion: checkout_complete</p>
              <p className="text-sm text-gray-500">Exit Criterion: [none]</p>
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4">
            {journeyData.map((step, i) => (
              <div key={i} className="flex-shrink-0">
                <div className="w-40 h-64 bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 rounded-2xl p-4 text-white relative">
                  <div className="absolute top-3 left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  {i === 1 || i === 3 ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 border-4 border-white rounded-full"></div>
                    </div>
                  ) : null}
                  {i === 1 || i === 3 ? (
                    <div className="absolute bottom-16 left-0 right-0 text-center">
                      <p className="font-bold">In App Push</p>
                      <button className="mt-2 px-4 py-1 bg-blue-500 rounded-full text-sm">
                        Listen Now
                      </button>
                    </div>
                  ) : null}
                </div>
                <p className="text-center mt-2 text-sm font-medium">{step.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-semibold flex items-center gap-2">
                  Listener_Onboarding_v1
                  <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded">LIVE</span>
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Key Metric: onboarding_complete = 70%<br/>
                  Secondary Metric: first_listen_within_1_day = 83%
                </p>
              </div>
              <div className="text-right mr-4">
                <p className="text-sm font-semibold">AI Generated</p>
                <p className="text-xs text-gray-500">This Campaign does not perform as expected</p>
                <p className="text-xs text-gray-500">Suggestion: Ramp up amount of push notifications</p>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center gap-2">
            View All Messages
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CRMJourneys