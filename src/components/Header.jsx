import { Search, SlidersHorizontal, ArrowUpDown, ChevronDown } from 'lucide-react'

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

export default Header