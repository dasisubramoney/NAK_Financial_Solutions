import { useState } from 'react'

const allTransactions = [
  { id: 'TXN-001', client: 'Acme Corp', description: 'Consulting fee – May', amount: '$12,500.00', type: 'Credit', account: 'Primary Operating', date: '2026-05-26', status: 'Completed' },
  { id: 'TXN-002', client: 'Beta Industries', description: 'Office supplies', amount: '$3,200.00', type: 'Debit', account: 'Primary Operating', date: '2026-05-25', status: 'Pending' },
  { id: 'TXN-003', client: 'Gamma Ltd', description: 'Advisory retainer', amount: '$8,750.00', type: 'Credit', account: 'Primary Operating', date: '2026-05-24', status: 'Completed' },
  { id: 'TXN-004', client: 'Delta Solutions', description: 'Software licences', amount: '$1,900.00', type: 'Debit', account: 'Payroll Account', date: '2026-05-23', status: 'Failed' },
  { id: 'TXN-005', client: 'Epsilon Co', description: 'Project milestone payment', amount: '$22,000.00', type: 'Credit', account: 'Primary Operating', date: '2026-05-22', status: 'Completed' },
  { id: 'TXN-006', client: 'Zeta Holdings', description: 'Audit services', amount: '$5,400.00', type: 'Credit', account: 'Client Trust', date: '2026-05-21', status: 'Completed' },
  { id: 'TXN-007', client: 'Eta Financial', description: 'Travel reimbursement', amount: '$890.00', type: 'Debit', account: 'Primary Operating', date: '2026-05-20', status: 'Completed' },
  { id: 'TXN-008', client: 'Theta Partners', description: 'Tax preparation fee', amount: '$4,200.00', type: 'Credit', account: 'Tax Reserve', date: '2026-05-19', status: 'Pending' },
]

const statusStyles = {
  Completed: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Failed: 'bg-red-100 text-red-700',
}

export default function Transactions() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')

  const filtered = allTransactions.filter((txn) => {
    const matchSearch =
      txn.client.toLowerCase().includes(search.toLowerCase()) ||
      txn.id.toLowerCase().includes(search.toLowerCase()) ||
      txn.description.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All' || txn.status === statusFilter
    const matchType = typeFilter === 'All' || txn.type === typeFilter
    return matchSearch && matchStatus && matchType
  })

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-500 mt-1">Full history of credits and debits.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
          <option>Failed</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option>All</option>
          <option>Credit</option>
          <option>Debit</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Client</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Account</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((txn) => (
              <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-gray-500">{txn.id}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{txn.client}</td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{txn.description}</td>
                <td className={`px-6 py-4 text-sm font-bold ${txn.type === 'Credit' ? 'text-green-700' : 'text-red-600'}`}>
                  {txn.type === 'Debit' ? '-' : '+'}{txn.amount}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{txn.type}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{txn.account}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{txn.date}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${statusStyles[txn.status]}`}>
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-10 text-center text-sm text-gray-400">
                  No transactions match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400">{filtered.length} of {allTransactions.length} transactions shown</p>
    </div>
  )
}
