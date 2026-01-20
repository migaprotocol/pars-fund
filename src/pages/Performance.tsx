import { TrendingUp, TrendingDown, DollarSign, BarChart3, Clock, Activity } from 'lucide-react'

interface PerformanceMetric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
}

const metrics: PerformanceMetric[] = [
  { label: 'Total Value Locked', value: '$0', change: '---', trend: 'neutral' },
  { label: '30-Day Return', value: '0%', change: '---', trend: 'neutral' },
  { label: 'Cumulative Yield', value: '$0', change: '---', trend: 'neutral' },
  { label: 'Sharpe Ratio', value: '---', change: '---', trend: 'neutral' },
]

const monthlyData = [
  { month: 'Jan 2026', inflows: '$0', outflows: '$0', yield: '$0', netChange: '$0' },
  { month: 'Feb 2026', inflows: '$0', outflows: '$0', yield: '$0', netChange: '$0' },
  { month: 'Mar 2026', inflows: '$0', outflows: '$0', yield: '$0', netChange: '$0' },
]

const chainBreakdown = [
  { chain: 'Ethereum', balance: '$0', percentage: '0%', yield: '0%' },
  { chain: 'Arbitrum', balance: '$0', percentage: '0%', yield: '0%' },
  { chain: 'Base', balance: '$0', percentage: '0%', yield: '0%' },
  { chain: 'Polygon', balance: '$0', percentage: '0%', yield: '0%' },
  { chain: 'Lux Network', balance: '$0', percentage: '0%', yield: '0%' },
]

export function Performance() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">Performance</span>
            </h1>
            <p className="text-white/60">
              Track treasury performance metrics, yields, and historical data.
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="glass-card p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/60 text-sm">{metric.label}</span>
                  {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                  {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
                  {metric.trend === 'neutral' && <Activity className="w-4 h-4 text-white/40" />}
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className={`text-sm mt-1 ${
                  metric.trend === 'up' ? 'text-green-400' :
                  metric.trend === 'down' ? 'text-red-400' : 'text-white/40'
                }`}>
                  {metric.change}
                </p>
              </div>
            ))}
          </div>

          {/* Performance Chart Placeholder */}
          <div className="glass-card p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-pars-gold" />
                Treasury Value Over Time
              </h2>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-sm bg-pars-gold/10 text-pars-gold rounded">1M</button>
                <button className="px-3 py-1 text-sm text-white/60 hover:bg-white/5 rounded">3M</button>
                <button className="px-3 py-1 text-sm text-white/60 hover:bg-white/5 rounded">1Y</button>
                <button className="px-3 py-1 text-sm text-white/60 hover:bg-white/5 rounded">All</button>
              </div>
            </div>
            <div className="h-64 flex items-center justify-center border border-white/10 rounded-lg bg-pars-deep/50">
              <p className="text-white/40">Chart data will populate once treasury is funded</p>
            </div>
          </div>

          {/* Chain Breakdown */}
          <div className="glass-card p-6 mb-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-pars-gold" />
              Chain Distribution
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-white/60 font-medium">Chain</th>
                    <th className="text-right py-3 text-white/60 font-medium">Balance</th>
                    <th className="text-right py-3 text-white/60 font-medium">% of Total</th>
                    <th className="text-right py-3 text-white/60 font-medium">Current Yield</th>
                  </tr>
                </thead>
                <tbody>
                  {chainBreakdown.map((chain) => (
                    <tr key={chain.chain} className="border-b border-white/5">
                      <td className="py-4 font-medium">{chain.chain}</td>
                      <td className="py-4 text-right">{chain.balance}</td>
                      <td className="py-4 text-right text-white/60">{chain.percentage}</td>
                      <td className="py-4 text-right text-green-400">{chain.yield}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Monthly Summary */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-pars-gold" />
              Monthly Summary
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-white/60 font-medium">Month</th>
                    <th className="text-right py-3 text-white/60 font-medium">Inflows</th>
                    <th className="text-right py-3 text-white/60 font-medium">Outflows</th>
                    <th className="text-right py-3 text-white/60 font-medium">Yield</th>
                    <th className="text-right py-3 text-white/60 font-medium">Net Change</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((row) => (
                    <tr key={row.month} className="border-b border-white/5">
                      <td className="py-4 font-medium">{row.month}</td>
                      <td className="py-4 text-right text-green-400">{row.inflows}</td>
                      <td className="py-4 text-right text-red-400">{row.outflows}</td>
                      <td className="py-4 text-right text-pars-gold">{row.yield}</td>
                      <td className="py-4 text-right">{row.netChange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
