import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import AcquisitionOverview from './pages/AcquisitionOverview'
import AcquisitionCreatives from './pages/AcquisitionCreatives'
import CRMJourneys from './pages/CRMJourneys'
import CRMLifecycle from './pages/CRMLifecycle'
import CRMOverview from './pages/CRMOverview'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'acquisition-overview' && (
  <AcquisitionOverview setCurrentPage={setCurrentPage} />
)}
          {currentPage === 'acquisition-creatives' && <AcquisitionCreatives />}
          {currentPage === 'crm-overview' && <CRMOverview />}
          {currentPage === 'crm-journeys' && <CRMJourneys />}
          {currentPage === 'crm-lifecycle' && <CRMLifecycle />}
        </main>
      </div>
    </div>
  )
}

export default App