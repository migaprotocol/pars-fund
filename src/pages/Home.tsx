import { Link } from 'react-router-dom'
import { ArrowRight, Wallet, PieChart, TrendingUp, Shield, Eye, BarChart3 } from 'lucide-react'

const stats = [
  { label: 'Total AUM', value: '$0', change: '---' },
  { label: 'Active DAOs', value: '10', change: 'All funded' },
  { label: 'Monthly Yield', value: '0%', change: '---' },
  { label: 'Transparency Score', value: '100%', change: 'Fully on-chain' },
]

const features = [
  {
    icon: PieChart,
    title: 'Allocation Tracking',
    description: 'Real-time visibility into how treasury funds are distributed across all 10 specialized DAOs.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Metrics',
    description: 'Track yield generation, growth metrics, and historical performance across all treasury positions.',
  },
  {
    icon: Wallet,
    title: 'Multi-Chain Treasury',
    description: 'Assets deployed across Ethereum, Arbitrum, Base, Polygon, and Lux Network for optimal yields.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Diversified strategies with protocol-level risk limits and multi-sig security controls.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'Every transaction, allocation, and yield source is publicly verifiable on-chain.',
  },
  {
    icon: BarChart3,
    title: 'Governance Reports',
    description: 'Regular treasury reports and performance audits available to all PARS holders.',
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">MIGA Protocol Treasury</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Transparent Treasury</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Track DAO allocations, view fund performance, and participate in treasury governance.
            Complete visibility into how protocol funds power the Persian diaspora.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/allocations"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              View Allocations
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/performance"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              Track Performance
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treasury Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              Treasury Allocation Model
            </h2>
            <div className="bg-pars-deep/50 rounded-lg p-6 font-mono text-center mb-6">
              <p className="text-xl md:text-2xl text-pars-gold">
                100% On-Chain | 10 DAOs | Multi-Chain Yield
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-pars-gold font-semibold mb-2">Diversified Assets</p>
                <p className="text-white/70 text-sm">
                  Treasury holds stablecoins, ETH, and protocol tokens across multiple chains.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Yield Strategies</p>
                <p className="text-white/70 text-sm">
                  Conservative DeFi yields fund ongoing DAO operations and grants.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Governance Control</p>
                <p className="text-white/70 text-sm">
                  vePARS holders vote on allocation changes and strategy updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Treasury Dashboard</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Track Every Dollar
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Complete transparency into treasury operations. Connect your wallet to see
            detailed analytics and participate in treasury governance.
          </p>
          <Link
            to="/allocations"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Explore Treasury
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
