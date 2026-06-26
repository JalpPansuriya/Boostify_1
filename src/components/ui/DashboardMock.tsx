import { 
  FiHome, FiCheck, FiPlus, FiMoreVertical, 
  FiBell, FiSearch, FiCreditCard, FiRepeat, 
  FiChevronDown, FiEdit3
} from 'react-icons/fi';
import StatChart from './StatChart';
import { cn } from '@/lib/utils';

export default function DashboardMock() {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 flex h-[480px] text-[11px] select-none pointer-events-none">
      {/* Dashboard Sidebar */}
      <aside className="w-44 border-r border-gray-100 flex flex-col p-4 bg-gray-50/50">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white font-bold text-[10px]">N</div>
          <span className="font-semibold text-gray-900">Nexora</span>
          <FiChevronDown className="ml-auto w-3 h-3" />
        </div>
        
        <nav className="space-y-1">
          <div className="flex items-center gap-2 px-2 py-1.5 bg-accent/10 text-accent rounded-md font-medium">
            <FiHome className="w-3.5 h-3.5" />
            Home
          </div>
          <div className="flex items-center justify-between px-2 py-1.5 text-muted-foreground hover:text-foreground">
            <div className="flex items-center gap-2">
              <FiEdit3 className="w-3.5 h-3.5" />
              Tasks
            </div>
            <span className="bg-gray-200 text-gray-600 px-1.5 rounded-full text-[9px]">10</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 text-muted-foreground">
            <FiRepeat className="w-3.5 h-3.5" />
            Transactions
          </div>
          <div className="flex items-center justify-between px-2 py-1.5 text-muted-foreground">
            <div className="flex items-center gap-2">
              <FiCreditCard className="w-3.5 h-3.5" />
              Payments
            </div>
            <FiChevronDown className="w-2.5 h-2.5" />
          </div>
        </nav>

        <div className="mt-8">
          <span className="px-2 text-[9px] uppercase tracking-wider text-muted-foreground font-bold">Workflows</span>
          <div className="mt-2 space-y-1">
            <div className="px-2 py-1 text-muted-foreground">Trade Routes</div>
            <div className="px-2 py-1 text-muted-foreground">Auto-Pay</div>
            <div className="px-2 py-1 text-muted-foreground">Notifications</div>
          </div>
        </div>
      </aside>

      {/* Dashboard Main Content */}
      <div className="flex-1 flex flex-col bg-[#F9FAFB]">
        {/* Top Bar */}
        <header className="h-12 border-b border-gray-100 flex items-center justify-between px-6 bg-white">
          <div className="flex items-center bg-gray-100 rounded-md px-3 py-1.5 w-64 text-muted-foreground">
            <FiSearch className="mr-2 w-3 h-3" />
            <span>Search anything...</span>
            <span className="ml-auto text-[9px] opacity-50">⌘K</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-primary text-white px-3 py-1.5 rounded-md font-medium">Move Money</button>
            <div className="relative">
              <FiBell className="w-4 h-4 text-gray-600" />
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center text-white font-bold">JB</div>
          </div>
        </header>

        {/* Page Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Welcome, Jane</h2>
            <div className="flex gap-2">
              <button className="bg-white border border-gray-200 px-3 py-1.5 rounded-full shadow-sm">Customize</button>
            </div>
          </div>

          {/* Action Pills */}
          <div className="flex flex-wrap gap-2">
            <button className="bg-accent text-white px-4 py-1.5 rounded-full font-medium shadow-sm shadow-accent/20">Send</button>
            <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-medium">Request</button>
            <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-medium">Transfer</button>
            <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-medium">Deposit</button>
            <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-medium">Pay Bill</button>
            <button className="bg-white border border-gray-200 px-4 py-1.5 rounded-full font-medium">Invoice</button>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Balance Card */}
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-muted-foreground font-medium">
                  <FiCreditCard className="w-3 h-3" />
                  Mercury Balance
                  <FiCheck className="text-green-500 w-2.5 h-2.5" />
                </div>
                <FiMoreVertical className="w-3.5 h-3.5 text-gray-400" />
              </div>
              <div className="text-2xl font-bold tracking-tight mb-2">
                $8,450,190<span className="text-xs text-muted-foreground font-normal">.32</span>
              </div>
              <div className="flex gap-4 text-[9px] mb-4">
                <div className="text-muted-foreground">Last 30 Days</div>
                <div className="text-green-600 font-semibold">+$1.8M</div>
                <div className="text-red-500 font-semibold">-$900K</div>
              </div>
              <StatChart />
            </div>

            {/* Accounts List */}
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Accounts</h3>
                <div className="flex gap-2 text-gray-400">
                  <FiPlus className="w-3.5 h-3.5" />
                  <FiMoreVertical className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="text-muted-foreground">Credit</div>
                  <div className="font-medium">$98,125.50</div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-muted-foreground">Treasury</div>
                  <div className="font-medium">$6,750,200.00</div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-muted-foreground">Operations</div>
                  <div className="font-medium">$1,592,864.82</div>
                </div>
              </div>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex justify-between items-center">
              <h3 className="font-semibold">Recent Transactions</h3>
              <div className="text-accent font-medium">View All</div>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-muted-foreground font-medium border-b border-gray-50">
                  <th className="px-4 py-2 font-medium">Description</th>
                  <th className="px-4 py-2 font-medium">Date</th>
                  <th className="px-4 py-2 font-medium text-right">Amount</th>
                  <th className="px-4 py-2 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { name: 'AWS Cloud', code: 'AWS', date: 'Oct 24', amount: '-$5,200.00', status: 'Pending', color: 'bg-orange-100 text-orange-600' },
                  { name: 'Client Payment', code: 'CP', date: 'Oct 23', amount: '+$125,000.00', status: 'Completed', color: 'bg-blue-100 text-blue-600', isPos: true },
                  { name: 'Monthly Payroll', code: 'PAY', date: 'Oct 22', amount: '-$85,450.00', status: 'Completed', color: 'bg-gray-100 text-gray-600' },
                  { name: 'Office Supplies', code: 'OFF', date: 'Oct 21', amount: '-$1,200.00', status: 'Completed', color: 'bg-purple-100 text-purple-600' }
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 flex items-center gap-2">
                      <div className={cn("w-6 h-6 rounded flex items-center justify-center font-bold text-[8px]", row.color)}>{row.code}</div>
                      {row.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{row.date}</td>
                    <td className={cn("px-4 py-3 text-right font-medium", row.isPos ? "text-green-600" : "text-foreground")}>{row.amount}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[9px]",
                        row.status === 'Pending' ? "bg-amber-50 text-amber-600" : "bg-green-50 text-green-600"
                      )}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}