import { useState, useEffect } from 'react'
import { TrendingUp, ChevronDown, ArrowRight, Trophy, TrendingDown, ImageIcon } from 'lucide-react'
import { ScatterChart, Scatter, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { scatterData, barData, tableData } from '../data/mockData'

function AcquisitionOverview() {
  const [summary, setSummary] = useState({
    totalSpend: 8432,
    roas: 1.02,
    cpi: { current: 4.43, goal: 2 },
    cpt: { current: 5.12, goal: 3 }
  })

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

export default AcquisitionOverview