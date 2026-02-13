import { useState } from 'react'
import { Home, TrendingUp, LifeBuoy, ChevronDown } from 'lucide-react'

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
          label="Overview"
            active={currentPage === 'crm-overview'}
            onClick={() => setCurrentPage('crm-overview')}
    />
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

export default Sidebar