'use client';
import { useEffect, useState } from 'react';
import { Search, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MarketsPage() {
    const [markets, setMarkets] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMarkets = async () => {
            try {
                const res = await fetch('/api/markets');
                const data = await res.json();
                setMarkets(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch", error);
            }
        };
        fetchMarkets();
        const interval = setInterval(fetchMarkets, 3000);
        return () => clearInterval(interval);
    }, []);

    const filteredMarkets = markets.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 glass-panel p-6 rounded-xl">
                <div>
                    <h1 className="text-3xl font-serif font-bold mb-2 flex items-center gap-2">
                        <span className="w-2 h-8 bg-[var(--neon-green)] rounded-full animate-pulse" />
                        MARKETS
                    </h1>
                    <p className="text-white/50 tracking-widest uppercase text-xs font-mono">Global Sentiment Ledger</p>
                </div>

                {/* Search Bar */}
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--neon-cyan)]/50" />
                    <input
                        type="text"
                        placeholder="SEARCH_ASSETS..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/20 border border-[var(--glass-border)] rounded-full py-3 pl-12 pr-6 text-sm font-mono tracking-widest focus:outline-none focus:border-[var(--neon-cyan)] transition-colors placeholder:text-white/20 text-[var(--neon-cyan)]"
                    />
                </div>
            </div>

            {/* Market Table */}
            {/* Market Table / List */}
            <div className="w-full glass-panel rounded-2xl overflow-hidden">
                {/* Headers - Hidden on small screens */}
                <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-[var(--glass-border)] text-xs font-bold text-[var(--neon-cyan)] tracking-widest uppercase bg-white/5">
                    <div className="col-span-4 pl-4">Asset</div>
                    <div className="col-span-2 text-right">Price</div>
                    <div className="col-span-2 text-right">24h Change</div>
                    <div className="col-span-2 text-right">Volume</div>
                    <div className="col-span-2 text-center">Action</div>
                </div>

                {loading ? (
                    <div className="p-20 text-center text-[var(--neon-cyan)] animate-pulse font-mono tracking-widest">SCANNING MARKET DATA...</div>
                ) : (
                    filteredMarkets.map((m, i) => (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            key={m.id}
                            className="flex flex-col md:grid md:grid-cols-12 gap-4 p-4 border-b border-[var(--glass-border)] items-start md:items-center hover:bg-white/[0.03] transition-colors group"
                        >
                            {/* Mobile: Top Row with Name and Price */}
                            <div className="w-full md:col-span-4 flex justify-between md:justify-start items-center gap-4 md:pl-4">
                                <div className="flex items-center gap-4">
                                    <span className="font-mono text-white/20 text-xs">0{i + 1}</span>
                                    <div>
                                        <div className="font-bold text-lg text-white group-hover:text-[var(--neon-cyan)] transition-colors">{m.name}</div>
                                        <div className="text-xs text-white/40 font-mono tracking-wider">{m.handle}</div>
                                    </div>
                                </div>
                                {/* Mobile Price Display */}
                                <div className="md:hidden font-mono text-lg text-white font-bold">
                                    ${m.price.toFixed(2)}
                                </div>
                            </div>

                            {/* Desktop Price Display */}
                            <div className="hidden md:block col-span-2 text-right font-mono text-lg text-white">
                                ${m.price.toFixed(2)}
                            </div>

                            {/* Stats Row for Mobile */}
                            <div className="w-full flex justify-between items-center md:contents">
                                <div className="md:hidden text-xs text-white/50">Statistics</div>

                                <div className={`col-span-2 text-right font-mono flex items-center justify-end gap-2 ${m.change_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    {m.change_24h >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {Math.abs(m.change_24h).toFixed(2)}%
                                </div>

                                <div className="col-span-2 text-right font-mono text-white/60">
                                    <span className="md:hidden mr-2 text-xs opacity-50">VOL:</span>
                                    ${(m.volume / 1000000).toFixed(1)}M
                                </div>
                            </div>

                            <div className="w-full md:col-span-2 flex justify-center gap-2 mt-3 md:mt-0">
                                <button className="w-full md:w-auto px-3 py-2 text-[10px] md:text-xs font-bold bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)] hover:bg-[var(--neon-cyan)] hover:text-black rounded transition-all tracking-widest shadow-[0_0_10px_rgba(0,240,255,0.1)] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                                    TRADE
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
