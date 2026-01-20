import { Shield, Zap, Lock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'

interface Strategy {
  name: string
  protocol: string
  chain: string
  allocation: string
  apy: string
  risk: 'low' | 'medium' | 'high'
  status: 'active' | 'pending' | 'paused'
  description: string
}

const strategies: Strategy[] = [
  {
    name: 'USDC Lending',
    protocol: 'Aave V3',
    chain: 'Ethereum',
    allocation: '30%',
    apy: '---',
    risk: 'low',
    status: 'pending',
    description: 'Blue-chip lending protocol with proven security track record.',
  },
  {
    name: 'ETH Staking',
    protocol: 'Lido',
    chain: 'Ethereum',
    allocation: '20%',
    apy: '---',
    risk: 'low',
    status: 'pending',
    description: 'Liquid staking for ETH with broad DeFi composability.',
  },
  {
    name: 'Stable LP',
    protocol: 'Curve',
    chain: 'Arbitrum',
    allocation: '15%',
    apy: '---',
    risk: 'low',
    status: 'pending',
    description: 'Stablecoin liquidity provision with minimal impermanent loss.',
  },
  {
    name: 'USDC Lending',
    protocol: 'Compound V3',
    chain: 'Base',
    allocation: '15%',
    apy: '---',
    risk: 'low',
    status: 'pending',
    description: 'Diversified lending exposure across chains.',
  },
  {
    name: 'DAI Savings',
    protocol: 'Spark',
    chain: 'Ethereum',
    allocation: '10%',
    apy: '---',
    risk: 'low',
    status: 'pending',
    description: 'MakerDAO ecosystem savings rate.',
  },
  {
    name: 'Reserve Buffer',
    protocol: 'Multi-sig',
    chain: 'Multi-chain',
    allocation: '10%',
    apy: '0%',
    risk: 'low',
    status: 'pending',
    description: 'Liquid reserves for operational expenses and emergencies.',
  },
]

const riskColors = {
  low: 'text-green-400 bg-green-400/10',
  medium: 'text-yellow-400 bg-yellow-400/10',
  high: 'text-red-400 bg-red-400/10',
}

const statusColors = {
  active: 'text-green-400 bg-green-400/10',
  pending: 'text-yellow-400 bg-yellow-400/10',
  paused: 'text-red-400 bg-red-400/10',
}

export function Strategies() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">Yield Strategies</span>
            </h1>
            <p className="text-white/60">
              Conservative DeFi strategies prioritizing capital preservation and consistent yield.
            </p>
          </div>

          {/* Strategy Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="glass-card p-6">
              <Shield className="w-8 h-8 text-pars-gold mb-4" />
              <h3 className="font-semibold mb-2">Capital Preservation</h3>
              <p className="text-white/60 text-sm">
                Only battle-tested protocols with multi-year track records and completed audits.
              </p>
            </div>
            <div className="glass-card p-6">
              <Lock className="w-8 h-8 text-pars-gold mb-4" />
              <h3 className="font-semibold mb-2">Multi-Sig Control</h3>
              <p className="text-white/60 text-sm">
                All strategy deployments require 4-of-7 multi-sig approval from DAO council.
              </p>
            </div>
            <div className="glass-card p-6">
              <TrendingUp className="w-8 h-8 text-pars-gold mb-4" />
              <h3 className="font-semibold mb-2">Sustainable Yield</h3>
              <p className="text-white/60 text-sm">
                Target 3-8% APY through lending, staking, and conservative LP positions.
              </p>
            </div>
          </div>

          {/* Risk Limits */}
          <div className="glass-card p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-pars-gold" />
              Risk Parameters
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-pars-deep/50 rounded-lg">
                <p className="text-white/60 text-sm mb-1">Max Single Protocol</p>
                <p className="text-xl font-bold">30%</p>
              </div>
              <div className="p-4 bg-pars-deep/50 rounded-lg">
                <p className="text-white/60 text-sm mb-1">Max Single Chain</p>
                <p className="text-xl font-bold">50%</p>
              </div>
              <div className="p-4 bg-pars-deep/50 rounded-lg">
                <p className="text-white/60 text-sm mb-1">Minimum Liquidity</p>
                <p className="text-xl font-bold">10%</p>
              </div>
              <div className="p-4 bg-pars-deep/50 rounded-lg">
                <p className="text-white/60 text-sm mb-1">Max Drawdown Limit</p>
                <p className="text-xl font-bold">5%</p>
              </div>
            </div>
          </div>

          {/* Active Strategies */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-pars-gold" />
              Strategy Allocation
            </h2>
            <div className="space-y-4">
              {strategies.map((strategy, index) => (
                <div
                  key={index}
                  className="p-4 border border-white/10 rounded-lg hover:border-white/20 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{strategy.name}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs ${riskColors[strategy.risk]}`}>
                          {strategy.risk} risk
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs ${statusColors[strategy.status]}`}>
                          {strategy.status}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm">{strategy.description}</p>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div>
                        <p className="text-white/40">Protocol</p>
                        <p className="font-medium">{strategy.protocol}</p>
                      </div>
                      <div>
                        <p className="text-white/40">Chain</p>
                        <p className="font-medium">{strategy.chain}</p>
                      </div>
                      <div>
                        <p className="text-white/40">Allocation</p>
                        <p className="font-medium text-pars-gold">{strategy.allocation}</p>
                      </div>
                      <div>
                        <p className="text-white/40">APY</p>
                        <p className="font-medium text-green-400">{strategy.apy}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Governance Note */}
          <div className="mt-8 p-6 border border-pars-gold/20 rounded-lg bg-pars-gold/5">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-6 h-6 text-pars-gold" />
              <h3 className="font-bold text-lg">Governance Controlled</h3>
            </div>
            <p className="text-white/60">
              All strategy changes require a governance vote with 7-day timelock.
              vePARS holders can propose new strategies or adjust allocations through the
              standard proposal process.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
