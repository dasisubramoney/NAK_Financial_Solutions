const kpis = [
  { label: 'Total Revenue', value: '$248,500', change: '+12.5%', positive: true, sub: 'vs last month' },
  { label: 'Total Expenses', value: '$89,200', change: '-3.2%', positive: true, sub: 'vs last month' },
  { label: 'Net Profit', value: '$159,300', change: '+18.1%', positive: true, sub: 'vs last month' },
  { label: 'Active Clients', value: '142', change: '+5', positive: true, sub: 'new this month' },
]

const recentTransactions = [
  { id: 'TXN-001', client: 'Acme Corp', amount: '$12,500', type: 'Credit', date: '2026-05-26', status: 'Completed' },
  { id: 'TXN-002', client: 'Beta Industries', amount: '$3,200', type: 'Debit', date: '2026-05-25', status: 'Pending' },
  { id: 'TXN-003', client: 'Gamma Ltd', amount: '$8,750', type: 'Credit', date: '2026-05-24', status: 'Completed' },
  { id: 'TXN-004', client: 'Delta Solutions', amount: '$1,900', type: 'Debit', date: '2026-05-23', status: 'Failed' },
  { id: 'TXN-005', client: 'Epsilon Co', amount: '$22,000', type: 'Credit', date: '2026-05-22', status: 'Completed' },
]

const statusStyles = {
  Completed: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Failed: 'bg-red-100 text-red-700',
}

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back — here is your financial overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map(({ label, value, change, positive, sub }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
            <p className={`text-sm mt-1.5 font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
              {change}{' '}
              <span className="text-gray-400 font-normal">{sub}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Recent Transactions</h3>
          <button className="text-sm text-blue-600 hover:underline font-medium">View all</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider bg-gray-50">
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">{txn.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{txn.client}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{txn.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{txn.type}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{txn.date}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${statusStyles[txn.status]}`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
