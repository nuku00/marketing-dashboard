import { useState } from 'react'
import { Home, TrendingUp, Users, LifeBuoy, Search, SlidersHorizontal, ArrowUpDown, ChevronDown, ArrowRight, Trophy, TrendingDown, ImageIcon } from 'lucide-react'
import { ScatterChart, Scatter, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const scatterData = [
  { spend: 1000, score: 1 },
  { spend: 1200, score: 1 },
  { spend: 5000, score: 2 },
  { spend: 8000, score: 2 },
  { spend: 15000, score: 3 },
  { spend: 40000, score: 4 }
]

const barData = [
  { tier: 'A', score: 0 },
  { tier: 'B', score: 3.8 },
  { tier: 'C', score: 0 },
  { tier: 'D', score: 1.8 },
  { tier: 'E', score: 0 }
]

const tableData = [
  { cid: 'CID_17', score: 4, spend: 91819, cpt: 21.34 },
  { cid: 'CID_1', score: 2, spend: 1827, cpt: 32.42 },
  { cid: 'CID_27', score: 1, spend: 1434, cpt: 45.83 },
  { cid: 'CID_33', score: 1, spend: 1886, cpt: 28.73 },
  { cid: 'CID_21', score: 1, spend: 978, cpt: 50.34 }
]

const creativeData = Array(16).fill({
  name: 'Creative Name',
  spend: '200 €',
  installRate: '15 %',
  cpi: '2.2 €',
  cpt: '4.2 €',
  testResults: 'n / a'
})

const journeyData = [
  { id: 'D0', label: 'D0' },
  { id: 'D0 + 20Sec', label: 'D0 + 20Sec' },
  { id: 'D0 + 1d', label: 'D0 + 1d' },
  { id: 'D0 + 2d', label: 'D0 + 2d' },
  { id: 'D0 + 3d', label: 'D0 + 3d' }
]

const metricCardData = [
  { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', chartColor: '#3B82F6' },
  { label: 'Activation Rate', value: '19%', change: '+6% to 2025', chartColor: '#3B82F6' },
  { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', chartColor: '#3B82F6' },
  { label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', chartColor: '#10B981' },
  { label: 'Churned Rate', value: '4%', change: '-5% to 2025', chartColor: '#3B82F6' }
]

const funnelMetrics = [
  { label: 'Downloads', value: '100K', change: '+5.2%', color: '#3B82F6' },
  { label: 'Trials', value: '10K', change: '+2.1%', color: '#3B82F6' },
  { label: 'Purchases', value: '2.4K', change: '+8.3%', color: '#3B82F6' },
  { label: 'Renewals', value: '1.4K', change: '+3.7%', color: '#3B82F6' },
  { label: 'Active Subs', value: '10K', change: '+4.2%', color: '#3B82F6' },
  { label: 'Revenue', value: '$420K', change: '+9.1%', color: '#3B82F6' }
]

const insights = [
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'High', color: 'bg-blue-600' },
  { text: 'Trial → Purchase CVR (7%) is below benchmark (15%)', status: 'Medium', color: 'bg-purple-600' },
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'Low', color: 'bg-blue-400' },
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'High', color: 'bg-blue-600' }
]

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'acquisition-overview' && <AcquisitionOverview />}
          {currentPage === 'acquisition-creatives' && <AcquisitionCreatives />}
          {currentPage === 'crm-journeys' && <CRMJourneys />}
          {currentPage === 'crm-lifecycle' && <CRMLifecycle />}
        </main>
      </div>
    </div>
  )
}

function Sidebar({ currentPage, setCurrentPage }) {
  const [acquisitionOpen, setAcquisitionOpen] = useState(true)
  const [crmOpen, setCrmOpen] = useState(true)

  return (
    <aside className="w-64 bg-white border-r border-gray-200">
      <div className="p-6">
        <h1 className="text-xl font-bold text-red-500">PRODUCT NAME</h1>
      </div>
      <nav className="px-3">
        <NavItem 
          icon={<Home className="w-5 h-5" />} 
          label="Home" 
          active={currentPage === 'home'}
          onClick={() => setCurrentPage('home')}
        />
        
        <div className="mt-2">
          <button
            onClick={() => setAcquisitionOpen(!acquisitionOpen)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
              currentPage.startsWith('acquisition') ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="flex-1 text-left font-medium">Acquisition</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${acquisitionOpen ? '' : '-rotate-90'}`} />
          </button>
          {acquisitionOpen && (
            <div className="ml-7 mt-1 space-y-1">
              <SubNavItem 
                label="Overview" 
                active={currentPage === 'acquisition-overview'}
                onClick={() => setCurrentPage('acquisition-overview')}
              />
              <SubNavItem 
                label="Creatives"
                active={currentPage === 'acquisition-creatives'}
                onClick={() => setCurrentPage('acquisition-creatives')}
              />
            </div>
          )}
        </div>

        <div className="mt-2">
          <button
            onClick={() => setCrmOpen(!crmOpen)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
              currentPage.startsWith('crm') ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <LifeBuoy className="w-5 h-5" />
            <span className="flex-1 text-left font-medium">CRM Lifecycle</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${crmOpen ? '' : '-rotate-90'}`} />
          </button>
          {crmOpen && (
            <div className="ml-7 mt-1 space-y-1">
              <SubNavItem 
                label="Journeys"
                active={currentPage === 'crm-journeys'}
                onClick={() => setCurrentPage('crm-journeys')}
              />
              <SubNavItem 
                label="Messages"
                active={currentPage === 'crm-messages'}
                onClick={() => setCurrentPage('crm-messages')}
              />
            </div>
          )}
        </div>
      </nav>
    </aside>
  )
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
        active ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  )
}

function SubNavItem({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-1.5 rounded text-sm ${
        active ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  )
}

function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <Search className="w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search" 
          className="flex-1 outline-none text-sm"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          <ChevronDown className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
          <ArrowUpDown className="w-4 h-4" />
          Order
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}

function HomePage() {
  const miniChartData = [
    { value: 20 }, { value: 25 }, { value: 22 }, { value: 28 }, { value: 26 }, { value: 30 }
  ]

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">Home</h1>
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
        <h2 className="text-lg font-semibold mb-6">Acquisition + Retention Funnel</h2>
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
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center gap-2">
            View Experiments
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

function AcquisitionOverview() {
  const [summary, setSummary] = useState({
    totalSpend: 8432,
    roas: 1.02,
    cpi: { current: 4.43, goal: 2 },
    cpt: { current: 5.12, goal: 3 }
  })
  const [loading, setLoading] = useState(false)

  // Beispiel: Daten vom Backend laden
  useEffect(() => {
    // Auskommentiert - aktiviere wenn dein Backend läuft:
    /*
    setLoading(true)
    fetch('https://deine-api.com/api/acquisition/summary')
      .then(res => res.json())
      .then(data => {
        setSummary(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('API Error:', err)
        setLoading(false)
      })
    */
  }, [])

  if (loading) return <div className="p-8">Lädt...</div>

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-semibold text-gray-800">Acquisition - Overview</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-6">Acquisition Summary</h2>
        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-500 mb-2">Total Spend</p>
            <p className="text-3xl font-bold text-gray-800">${summary.totalSpend}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">ROAS</p>
            <p className="text-3xl font-bold text-gray-800">{summary.roas}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">CPI</p>
            <p className="text-sm text-gray-600">Current: <span className="text-xl font-bold text-red-500">${summary.cpi.current}</span></p>
            <p className="text-sm text-gray-600">Goal: <span className="font-semibold">${summary.cpi.goal}</span></p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">CPT</p>
            <p className="text-sm text-gray-600">Current: <span className="text-xl font-bold text-red-500">${summary.cpt.current}</span></p>
            <p className="text-sm text-gray-600">Goal: <span className="font-semibold">${summary.cpt.goal}</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Creative Ad Score Summary</h2>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500">
                <th className="pb-3">Success</th>
                <th className="pb-3">Count</th>
                <th className="pb-3">Percentage</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-t">
                <td className="py-3">Score ≥ 3</td>
                <td className="py-3">18</td>
                <td className="py-3">18.9%</td>
              </tr>
              <tr className="border-t">
                <td className="py-3">Other</td>
                <td className="py-3">77</td>
                <td className="py-3">81.1%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Total Creative Ads Scored</h2>
              <p className="text-5xl font-bold text-gray-800 mt-2">95</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              View Creatives
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <p className="text-sm font-semibold">Best Performing</p>
              </div>
              <p className="text-xs text-gray-500">Score: 4</p>
              <div className="mt-2 flex items-center gap-2">
                <p className="text-lg font-bold">CID_17</p>
                <div className="w-10 h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="border rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-gray-400" />
                <p className="text-sm font-semibold">Least Performing</p>
              </div>
              <p className="text-xs text-gray-500">Score: 0</p>
              <div className="mt-2 flex items-center gap-2">
                <p className="text-lg font-bold">CID_2</p>
                <div className="w-10 h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-2">Spend vs Total Score by Creative</h2>
          <p className="text-xs text-gray-500 mb-4">Relationship between ad spend and overall creative performance score</p>
          <ResponsiveContainer width="100%" height={250}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="spend" name="Spend" />
              <YAxis dataKey="score" name="Total Score" />
              <Tooltip />
              <Scatter data={scatterData} fill="#3B82F6" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-2">Average CPT by Tier</h2>
          <p className="text-xs text-gray-500 mb-4">Compare average Cost Per Transaction across different performance tiers</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tier" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Creative Ad Performance</h2>
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b">
              <th className="pb-3">CID</th>
              <th className="pb-3">Preview</th>
              <th className="pb-3">
                <div className="flex items-center gap-1">
                  Total Score
                  <ChevronDown className="w-4 h-4 text-blue-600" />
                </div>
              </th>
              <th className="pb-3">Spend</th>
              <th className="pb-3">CPT</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, i) => (
              <tr key={i} className={`border-b ${i % 2 === 0 ? 'bg-blue-50' : ''}`}>
                <td className="py-3 font-medium">{row.cid}</td>
                <td className="py-3">
                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <ImageIcon className="w-4 h-4 text-gray-400" />
                  </div>
                </td>
                <td className="py-3 font-semibold">{row.score}</td>
                <td className="py-3">{row.spend}</td>
                <td className="py-3">{row.cpt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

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

export default App