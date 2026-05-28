import { useState } from 'react'

const accounts = [
  { id: 'ACC-001', name: 'Primary Operating', bank: 'ANZ Bank', bsb: '012-003', number: '****4521', balance: '$124,800.00', type: 'Cheque', status: 'Active' },
  { id: 'ACC-002', name: 'Tax Reserve', bank: 'Westpac', bsb: '032-100', number: '****7834', balance: '$48,200.00', type: 'Savings', status: 'Active' },
  { id: 'ACC-003', name: 'Payroll Account', bank: 'CommBank', bsb: '062-001', number: '****2290', balance: '$32,500.00', type: 'Cheque', status: 'Active' },
  { id: 'ACC-004', name: 'Client Trust', bank: 'NAB', bsb: '083-004', number: '****6611', balance: '$215,000.00', type: 'Trust', status: 'Active' },
  { id: 'ACC-005', name: 'Investment Fund', bank: 'ANZ Bank', bsb: '012-003', number: '****9902', balance: '$0.00', type: 'Investment', status: 'Inactive' },
]

const typeColors = {
  Cheque: 'bg-blue-100 text-blue-700',
  Savings: 'bg-emerald-100 text-emerald-700',
  Trust: 'bg-purple-100 text-purple-700',
  Investment: 'bg-amber-100 text-amber-700',
}

export default function Accounts() {
  const [search, setSearch] = useState('')

  const filtered = accounts.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.bank.toLowerCase().includes(search.toLowerCase())
  )

  const totalBalance = accounts
    .filter((a) => a.status === 'Active')
    .reduce((sum, a) => sum + parseFloat(a.balance.replace(/[$,]/g, '')), 0)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Accounts</h1>
          <p className="text-gray-500 mt-1">
            Total balance across active accounts:{' '}
            <span className="font-semibold text-gray-900">
              ${totalBalance.toLocaleString('en-AU', { minimumFractionDigits: 2 })}
            </span>
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Account
        </button>
      </div>

      <div className="relative max-w-sm">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search accounts..."
          className="pl-9 pr-4 py-2.5 w-full border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">
              <th className="px-6 py-3">Account</th>
              <th className="px-6 py-3">Bank</th>
              <th className="px-6 py-3">BSB / Number</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Balance</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((acc) => (
              <tr key={acc.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-semibold text-gray-900">{acc.name}</p>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">{acc.id}</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{acc.bank}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-mono text-gray-600">{acc.bsb}</p>
                  <p className="text-xs font-mono text-gray-400">{acc.number}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${typeColors[acc.type]}`}>
                    {acc.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900">{acc.balance}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    acc.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {acc.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-sm text-blue-600 hover:underline font-medium">View</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-10 text-center text-sm text-gray-400">
                  No accounts match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
