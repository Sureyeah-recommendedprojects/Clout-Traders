'use client';
import { Crown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
    const topTraders = [
        { rank: 1, address: '0x8f...4a21', pnl: '+$420,092', winRate: '88%', tier: 'GOLD' },
        { rank: 2, address: '0x3a...99b2', pnl: '+$215,400', winRate: '72%', tier: 'SILVER' },
        { rank: 3, address: '0xc1...00aa', pnl: '+$189,230', winRate: '64%', tier: 'BRONZE' },
        { rank: 4, address: '0x99...ee12', pnl: '+$92,000', winRate: '58%', tier: 'IRON' },
        { rank: 5, address: '0xbb...1122', pnl: '+$84,500', winRate: '61%', tier: 'IRON' },
    ];

    return (
        <div className="space-y-6">
            <div className="glass-panel p-10 rounded-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.png')] opacity-10" />
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center justify-center w-20 h-20 bg-[var(--neon-gold)]/10 rounded-full border border-[var(--neon-gold)]/30 mb-6 relative z-10"
                >
                    <Crown className="text-[var(--neon-gold)] w-10 h-10" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 relative z-10 text-white">HALL OF FAME</h1>
                <p className="text-xl text-white/50 tracking-[0.3em] uppercase relative z-10">Who controls the narrative?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Top 3 Cards */}
                {[1, 0, 2].map((idx) => {
                    const trader = topTraders[idx];
                    const isFirst = idx === 0;
                    return (
                        <motion.div
                            key={trader.rank}
                            whileHover={{ y: -10 }}
                            className={`glass-panel p-8 rounded-2xl flex flex-col items-center text-center relative ${isFirst ? 'border-[var(--neon-gold)] shadow-[0_0_30px_rgba(212,175,55,0.15)]' : 'border-[var(--glass-border)]'}`}
                        >
                            {isFirst && (
                                <div className="absolute -top-4 bg-[var(--neon-gold)] text-black px-4 py-1 rounded-full text-xs font-bold tracking-widest shadow-lg shadow-[#D4AF37]/20">
                                    #1 GOAT
                                </div>
                            )}
                            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-white/10 to-transparent mb-4 flex items-center justify-center font-mono text-xs border border-white/10">
                                AVATAR
                            </div>
                            <h3 className="text-xl font-bold font-mono mb-2 text-white">{trader.address}</h3>
                            <div className={`text-3xl font-bold mb-2 ${isFirst ? 'text-[var(--neon-gold)]' : 'text-white'}`}>{trader.pnl}</div>
                            <div className="text-sm text-white/40 tracking-wider">NET PROFIT</div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Full Table */}
            {/* Full Table */}
            <div className="glass-panel rounded-2xl overflow-hidden">
                <div className="hidden md:flex px-8 py-6 border-b border-[var(--glass-border)] gap-4 text-xs font-bold text-[var(--neon-cyan)] tracking-widest uppercase bg-white/5">
                    <div className="w-12">Rank</div>
                    <div className="flex-1">Trader</div>
                    <div className="w-32 text-right">Win Rate</div>
                    <div className="w-40 text-right">Total PNL</div>
                </div>

                {topTraders.map((trader) => (
                    <div key={trader.rank} className="px-6 md:px-8 py-4 md:py-6 border-b border-[var(--glass-border)] flex flex-col md:flex-row gap-2 md:gap-4 items-start md:items-center hover:bg-white/[0.03] transition-colors">
                        <div className="flex justify-between w-full md:w-auto items-center">
                            <div className="flex items-center gap-4">
                                <span className="w-8 md:w-12 font-mono text-[var(--neon-gold)] font-bold text-lg md:text-base">#{trader.rank}</span>
                                <span className="md:hidden font-mono text-white text-lg">{trader.address}</span>
                            </div>
                            {/* Mobile PNL */}
                            <span className="md:hidden font-bold text-green-400 font-mono">{trader.pnl}</span>
                        </div>

                        <div className="hidden md:block flex-1 font-mono text-white">{trader.address}</div>

                        <div className="flex justify-between w-full md:w-auto md:contents text-sm">
                            <span className="md:hidden text-white/40">Win Rate</span>
                            <div className="w-auto md:w-32 text-right text-white/60 font-mono">{trader.winRate}</div>
                        </div>

                        <div className="hidden md:block w-40 text-right font-bold text-green-400 font-mono">{trader.pnl}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
