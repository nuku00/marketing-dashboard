import { useState } from 'react'
import { Search, SlidersHorizontal, ArrowUpDown, ChevronDown, X, Calendar } from 'lucide-react'

function Header() {
  const [filterOpen, setFilterOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Country')
  const [selectedFilters, setSelectedFilters] = useState({
    timeframe: null,
    sinceYear: undefined,
    sinceQuarter: undefined,
    segment: [],
    country: [],
    platform: []
  })

  // Filter Kategorien
  const categories = ['Timeframe', 'Segment', 'Country', 'Platform']

  // Filter Optionen
  const filterOptions = {
    Timeframe: [
      { label: 'Since Start', value: 'since_start' },
      { label: 'Since Year', value: 'since_year' },
      { label: 'Custom Range', value: 'custom' }
    ],
    Segment: [
      { label: 'Free', value: 'free' },
      { label: 'Monthly', value: 'monthly' },
      { label: 'Yearly', value: 'yearly' }
    ],
    Country: [
      { label: 'U.S.', value: 'us' },
      { label: 'U.K.', value: 'uk' },
      { label: 'Germany', value: 'germany' },
      { label: 'Italy', value: 'italy' },
      { label: 'Canada', value: 'canada' },
      { label: 'Spain', value: 'spain' },
      { label: 'France', value: 'france' },
      { label: 'Japan', value: 'japan' }
    ],
    Platform: [
      { label: 'iOS', value: 'ios' },
      { label: 'Android', value: 'android' },
      { label: 'macOS', value: 'macos' },
      { label: 'Windows', value: 'windows' }
    ]
  }

  const toggleFilter = (category, value) => {
    const key = category.toLowerCase()
    
    if (category === 'Timeframe') {
      setSelectedFilters({
        ...selectedFilters,
        timeframe: value
      })
    } else {
      const current = selectedFilters[key]
      if (current.includes(value)) {
        setSelectedFilters({
          ...selectedFilters,
          [key]: current.filter(v => v !== value)
        })
      } else {
        setSelectedFilters({
          ...selectedFilters,
          [key]: [...current, value]
        })
      }
    }
  }

  const clearFilters = () => {
  setSelectedFilters({
    timeframe: null,
    sinceYear: undefined,
    sinceQuarter: undefined,
    segment: [],
    country: [],
    platform: []
  })
}

  const isSelected = (category, value) => {
    const key = category.toLowerCase()
    if (category === 'Timeframe') {
      return selectedFilters.timeframe === value
    }
    return selectedFilters[key].includes(value)
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 relative">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <Search className="w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search" 
          className="flex-1 outline-none text-sm"
        />
      </div>
      
      <div className="flex items-center gap-3">
        {/* Filters Button */}
        <div className="relative">
          <button 
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg ${
              filterOpen ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Filter Dropdown - JETZT ALLES IN EINEM! */}
          {filterOpen && (
            <div className="absolute right-0 mt-2 w-[600px] bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
              
              {/* Main Content */}
              <div className="flex">
                {/* Left: Categories */}
                <div className="w-48 border-r border-gray-200 p-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                        activeCategory === category
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Right: Options */}
                <div className="flex-1 p-4 pb-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-800">{activeCategory}</h3>
                    <button 
                      onClick={() => setFilterOpen(false)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Search Bar (nur für Country und Platform) */}
                  {(activeCategory === 'Country' || activeCategory === 'Platform') && (
                    <div className="mb-4 relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                      />
                    </div>
                  )}

                  {/* Timeframe Options */}
                  {activeCategory === 'Timeframe' && (
                    <div className="space-y-4">
                      {/* Since Start */}
                      <label className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="timeframe"
                          checked={isSelected('Timeframe', 'since_start')}
                          onChange={() => toggleFilter('Timeframe', 'since_start')}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Since Start</span>
                      </label>

                      {/* Since Year with Dropdown */}
                      <div className="px-3 py-2 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.sinceYear !== undefined}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedFilters({
                                  ...selectedFilters,
                                  sinceYear: new Date().getFullYear()
                                })
                              } else {
                                const { sinceYear, ...rest } = selectedFilters
                                setSelectedFilters(rest)
                              }
                            }}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">Since Year</span>
                        </label>
                        
                        {selectedFilters.sinceYear !== undefined && (
                          <select
                            value={selectedFilters.sinceYear}
                            onChange={(e) => setSelectedFilters({
                              ...selectedFilters,
                              sinceYear: parseInt(e.target.value)
                            })}
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                          >
                            {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(year => (
                              <option key={year} value={year}>{year}</option>
                            ))}
                          </select>
                        )}
                      </div>

                      {/* Since Quarter with Dropdown */}
                      <div className="px-3 py-2 space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.sinceQuarter !== undefined}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedFilters({
                                  ...selectedFilters,
                                  sinceQuarter: { year: new Date().getFullYear(), quarter: 'Q1' }
                                })
                              } else {
                                const { sinceQuarter, ...rest } = selectedFilters
                                setSelectedFilters(rest)
                              }
                            }}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">Since Quarter</span>
                        </label>
                        
                        {selectedFilters.sinceQuarter !== undefined && (
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={selectedFilters.sinceQuarter.year}
                              onChange={(e) => setSelectedFilters({
                                ...selectedFilters,
                                sinceQuarter: {
                                  ...selectedFilters.sinceQuarter,
                                  year: parseInt(e.target.value)
                                }
                              })}
                              className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                            >
                              {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(year => (
                                <option key={year} value={year}>{year}</option>
                              ))}
                            </select>
                            
                            <select
                              value={selectedFilters.sinceQuarter.quarter}
                              onChange={(e) => setSelectedFilters({
                                ...selectedFilters,
                                sinceQuarter: {
                                  ...selectedFilters.sinceQuarter,
                                  quarter: e.target.value
                                }
                              })}
                              className="px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                            >
                              <option value="Q1">Q1</option>
                              <option value="Q2">Q2</option>
                              <option value="Q3">Q3</option>
                              <option value="Q4">Q4</option>
                            </select>
                          </div>
                        )}
                      </div>

                      {/* Custom Date Range */}
                      <label className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <input
                          type="radio"
                          name="timeframe"
                          checked={isSelected('Timeframe', 'custom')}
                          onChange={() => toggleFilter('Timeframe', 'custom')}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Custom Range</span>
                      </label>

                      {selectedFilters.timeframe === 'custom' && (
                        <div className="mt-2 p-4 bg-gray-50 rounded-lg space-y-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
                            <div className="relative">
                              <input
                                type="date"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                              />
                              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
                            <div className="relative">
                              <input
                                type="date"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                              />
                              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}


                  {/* Segment / Country / Platform Options */}
                  {activeCategory !== 'Timeframe' && (
                    <div className="space-y-1 max-h-64 overflow-y-auto">
                      {filterOptions[activeCategory].map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={isSelected(activeCategory, option.value)}
                            onChange={() => toggleFilter(activeCategory, option.value)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Buttons - JETZT TEIL VOM DROPDOWN! */}
              <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end gap-2">
                <button 
                  onClick={clearFilters}
                  className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Clear All
                </button>
                <button 
                  onClick={() => setFilterOpen(false)}
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Order Button */}
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
          <ArrowUpDown className="w-4 h-4" />
          Order
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Overlay */}
      {filterOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setFilterOpen(false)}
        />
      )}
    </header>
  )
}

export default Header