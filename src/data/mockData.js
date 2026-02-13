export const scatterData = [
  { spend: 1000, score: 1 },
  { spend: 1200, score: 1 },
  { spend: 5000, score: 2 },
  { spend: 8000, score: 2 },
  { spend: 15000, score: 3 },
  { spend: 40000, score: 4 }
]

export const barData = [
  { tier: 'A', score: 0 },
  { tier: 'B', score: 3.8 },
  { tier: 'C', score: 0 },
  { tier: 'D', score: 1.8 },
  { tier: 'E', score: 0 }
]

export const tableData = [
  { cid: 'CID_17', score: 4, spend: 91819, cpt: 21.34 },
  { cid: 'CID_1', score: 2, spend: 1827, cpt: 32.42 },
  { cid: 'CID_27', score: 1, spend: 1434, cpt: 45.83 },
  { cid: 'CID_33', score: 1, spend: 1886, cpt: 28.73 },
  { cid: 'CID_21', score: 1, spend: 978, cpt: 50.34 }
]

export const creativeData = Array(16).fill({
  name: 'Creative Name',
  spend: '200 €',
  installRate: '15 %',
  cpi: '2.2 €',
  cpt: '4.2 €',
  testResults: 'n / a'
})

export const journeyData = [
  { id: 'D0', label: 'D0' },
  { id: 'D0 + 20Sec', label: 'D0 + 20Sec' },
  { id: 'D0 + 1d', label: 'D0 + 1d' },
  { id: 'D0 + 2d', label: 'D0 + 2d' },
  { id: 'D0 + 3d', label: 'D0 + 3d' }
]

export const metricCardData = [
  { label: 'Onboarding Complete', value: '33%', change: '+66% to 2025', chartColor: '#3B82F6' },
  { label: 'Activation Rate', value: '19%', change: '+6% to 2025', chartColor: '#3B82F6' },
  { label: 'Engagement Rate', value: '77%', change: '+83% to 2025', chartColor: '#3B82F6' },
  { label: 'Lapsed Rate', value: '9%', change: '-1% to 2025', chartColor: '#10B981' },
  { label: 'Churned Rate', value: '4%', change: '-5% to 2025', chartColor: '#3B82F6' }
]

export const funnelMetrics = [
  { label: 'Downloads', value: '100K', change: '+5.2%', color: '#3B82F6' },
  { label: 'Trials', value: '10K', change: '+2.1%', color: '#3B82F6' },
  { label: 'Purchases', value: '2.4K', change: '+8.3%', color: '#3B82F6' },
  { label: 'Renewals', value: '1.4K', change: '+3.7%', color: '#3B82F6' },
  { label: 'Active Subs', value: '10K', change: '+4.2%', color: '#3B82F6' },
  { label: 'Revenue', value: '$420K', change: '+9.1%', color: '#3B82F6' }
]

export const insights = [
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'High', color: 'bg-blue-600' },
  { text: 'Trial → Purchase CVR (7%) is below benchmark (15%)', status: 'Medium', color: 'bg-purple-600' },
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'Low', color: 'bg-blue-400' },
  { text: 'Trial → Purchase CVR (12%) is below benchmark (15%)', status: 'High', color: 'bg-blue-600' }
]