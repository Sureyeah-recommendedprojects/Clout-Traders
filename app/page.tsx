'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Globe, Activity, TrendingUp, Cpu, Lock } from 'lucide-react';

// We will use icons and css art mainly to keep it fast and responsive.

export default function LandingPage() {
  return (
    <div className="space-y-32 pb-20">

      {/* HER SECTIO */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-start pt-20">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--neon-purple)]/10 to-transparent blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl z-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full border border-[var(--neon-gold)]/30 bg-[var(--neon-gold)]/10 text-[var(--neon-gold)] text-xs font-bold tracking-widest animate-pulse">
              V2.4 ALPHA LIVE
            </span>
            <span className="text-white/40 text-xs font-mono">ON MONAD TESTNET</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-8">
            LONG THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-gold)] to-yellow-200">GLORY</span>.
            <br />
            SHORT THE <span className="text-white/20">FALL</span>.
          </h1>

          <p className="text-xl text-white/60 max-w-2xl leading-relaxed mb-10">
            The first Reputation Derivatives Layer powered by NodeOps and Monad.
            Trade social sentiment with high-frequency precision and zero-knowledge proofs.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/dashboard">
              <button className="px-8 py-4 bg-[var(--neon-cyan)] text-black font-bold text-lg rounded-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center gap-2">
                <Activity size={20} />
                LAUNCH APP
              </button>
            </Link>
            <Link href="https://docs.ozy.xyz" target='_blank'>
              <button className="px-8 py-4 bg-white/5 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition-all border border-white/10 flex items-center gap-2">
                READ DOCS
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Abstract Visuals */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 aspect-square hidden lg:block opacity-40">
          <div className="w-full h-full border border-[var(--neon-cyan)]/20 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-4 border border-[var(--neon-purple)]/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--neon-cyan)]/10 to-transparent blur-3xl" />
        </div>
      </section>

      {/* BENEFITS / STATS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "TRANSACTIONS / SEC", value: "10,000+", icon: <Zap className="text-[var(--neon-cyan)]" /> },
          { label: "ORACLE LATENCY", value: "< 200ms", icon: <Activity className="text-[var(--neon-green)]" /> },
          { label: "TOTAL VALUE LOCKED", value: "$42.5M", icon: <TrendingUp className="text-[var(--neon-gold)]" /> }
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            key={i}
            className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center hover:bg-white/[0.02] transition-colors border border-white/5"
          >
            <div className="mb-4 p-4 rounded-full bg-white/5">{stat.icon}</div>
            <h3 className="text-4xl font-bold font-mono mb-2">{stat.value}</h3>
            <p className="text-xs tracking-[0.2em] text-white/40">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* FEATURES */}
      <section className="relative">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-white">
                TRADE <span className="text-[var(--neon-purple)]">INFLUENCE</span>.
              </h2>
              <p className="text-white/50 leading-relaxed">
                Ozy abstracts complex social metrics into tradeable assets.
                When a creator's engagement spikes, so does their token.
                When they fudge the numbers, you short.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: "Liquid Reputation Markets", desc: "Instant liquidity for any creator with >10k followers." },
                { title: "NodeOps Verification", desc: "Decentralized nodes verify API data to prevent manipulation." },
                { title: "Flash Swaps", desc: "Leverage arbitrage opportunities across social platforms." }
              ].map((feat, i) => (
                <div key={i} className="flex gap-4 p-4 border-l-2 border-[var(--neon-purple)]/30 hover:border-[var(--neon-purple)] bg-white/[0.01] transition-all">
                  <div className="mt-1"><Shield size={18} className="text-[var(--neon-purple)]" /></div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{feat.title}</h4>
                    <p className="text-sm text-white/40">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative h-[500px] w-full bg-black rounded-3xl border border-[var(--glass-border)] overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.png')] opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* Mock UI Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%]">
              <div className="glass-panel p-6 rounded-xl border border-[var(--neon-cyan)]/20 shadow-[0_0_50px_rgba(0,240,255,0.1)] mb-4 animate-[float_4s_ease-in-out_infinite]">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--neon-cyan)]/20 flex items-center justify-center">
                      <Globe size={20} className="text-[var(--neon-cyan)]" />
                    </div>
                    <div>
                      <div className="font-bold">@ElonMusk</div>
                      <div className="text-xs text-white/40">Twitter / X</div>
                    </div>
                  </div>
                  <div className="text-green-400 font-mono font-bold">+12.4%</div>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[75%] bg-[var(--neon-cyan)]" />
                </div>
              </div>

              <div className="glass-panel p-6 rounded-xl border border-[var(--neon-purple)]/20 shadow-[0_0_50px_rgba(180,0,255,0.1)] ml-12 animate-[float_5s_ease-in-out_infinite]">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--neon-purple)]/20 flex items-center justify-center">
                      <Activity size={20} className="text-[var(--neon-purple)]" />
                    </div>
                    <div>
                      <div className="font-bold">@MrBeast</div>
                      <div className="text-xs text-white/40">YouTube</div>
                    </div>
                  </div>
                  <div className="text-red-400 font-mono font-bold">-2.1%</div>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-[var(--neon-purple)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-20 border-y border-white/5 bg-white/[0.01]">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold mb-4">POWERED BY <span className="text-[var(--neon-gold)]">GIANTS</span></h2>
          <p className="text-white/40">Leveraging the fastest stack in Web3.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "MONAD", desc: "10,000 TPS Execution" },
            { name: "NODEOPS", desc: "AI-Actuated Infra" },
            { name: "PYTH", desc: "Real-time Oracles" },
            { name: "LAYERZERO", desc: "Omnichain Messaging" }
          ].map((tech, i) => (
            <div key={i} className="flex flex-col items-center gap-4 group cursor-pointer">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[var(--neon-gold)] group-hover:bg-[var(--neon-gold)]/10 transition-all">
                <Cpu size={32} className="text-white/60 group-hover:text-[var(--neon-gold)] transition-colors" />
              </div>
              <div className="text-center">
                <div className="font-bold tracking-widest">{tech.name}</div>
                <div className="text-xs text-white/40 mt-1">{tech.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--neon-gold)]/30 bg-gradient-to-br from-[#D4AF37]/10 to-black p-12 text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-5xl font-serif font-bold mb-6">READY TO APE?</h2>
          <p className="text-white/60 mb-8 text-lg">
            Join 12,000+ traders in the most volatile social finance arena ever built.
            <br />
            <span className="text-[var(--neon-gold)] font-bold">No KYC. No Filters. Just Alpha.</span>
          </p>
          <Link href="/dashboard">
            <button className="px-12 py-5 bg-[var(--neon-gold)] text-black font-black text-xl rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(212,175,55,0.4)]">
              ENTER COMMAND CENTER
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}
