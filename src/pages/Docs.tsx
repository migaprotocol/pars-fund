import { ExternalLink, Book, Code, Shield, Wallet } from 'lucide-react'

const docs = [
  {
    icon: Book,
    title: 'Treasury Whitepaper',
    description: 'Complete documentation of treasury structure, allocation model, and governance.',
    href: 'https://migaprotocol.xyz/docs/treasury',
  },
  {
    icon: Wallet,
    title: 'Allocation Policy',
    description: 'Detailed breakdown of DAO allocations, rebalancing rules, and emergency procedures.',
    href: 'https://migaprotocol.xyz/docs/allocation',
  },
  {
    icon: Shield,
    title: 'Risk Framework',
    description: 'Risk parameters, strategy limits, and security audit reports.',
    href: 'https://migaprotocol.xyz/docs/risk',
  },
  {
    icon: Code,
    title: 'Smart Contracts',
    description: 'Treasury contract addresses, ABIs, and integration documentation.',
    href: 'https://migaprotocol.xyz/docs/contracts',
  },
]

export function Docs() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-white/60 mb-8">
            Learn about PARS Fund treasury management, allocation policies, and governance.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {docs.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 hover:border-pars-gold/30 transition-all group"
              >
                <doc.icon className="w-10 h-10 text-pars-gold mb-4 group-hover:scale-110 transition-transform" />
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold">{doc.title}</h3>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-pars-gold transition-colors" />
                </div>
                <p className="text-white/60">{doc.description}</p>
              </a>
            ))}
          </div>

          {/* Quick Reference */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Quick Reference</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Treasury Model</h3>
                <div className="bg-pars-deep p-4 rounded-lg text-sm space-y-2">
                  <p><span className="text-white/60">Total Allocation:</span> 100% across 10 DAOs + 5% Emergency Reserve</p>
                  <p><span className="text-white/60">Rebalancing:</span> Quarterly or via governance proposal</p>
                  <p><span className="text-white/60">Yield Distribution:</span> Proportional to DAO allocation weights</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Multi-Sig Configuration</h3>
                <div className="bg-pars-deep p-4 rounded-lg text-sm space-y-2">
                  <p><span className="text-white/60">Signers Required:</span> 4 of 7</p>
                  <p><span className="text-white/60">Timelock:</span> 48h for standard, 24h for emergencies</p>
                  <p><span className="text-white/60">Signer Rotation:</span> Annual via governance vote</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Supported Chains</h3>
                <div className="flex flex-wrap gap-2">
                  {['Ethereum', 'Arbitrum', 'Base', 'Polygon', 'Lux'].map((chain) => (
                    <span key={chain} className="px-3 py-1 bg-pars-deep rounded-full text-sm">
                      {chain}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">Contract Addresses</h3>
                <p className="text-white/60 text-sm">
                  Treasury contracts are currently in development. Addresses will be published
                  after security audits are complete.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
