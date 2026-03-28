'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Youtube, Twitch, Facebook, Instagram, Twitter, Music } from 'lucide-react';

export default function MarketCard({ market }: { market: any }) {
    const isBullish = market.status === 'BULLISH';
    const isBearish = market.status === 'BEARISH';

    // Format chart data for Recharts
    const chartData = market.chart_data.map((val: number, i: number) => ({ i, val }));
    const color = isBullish ? '#10B981' : isBearish ? '#EF4444' : '#00f0ff'; // Cyan for neutral/other

    // Map ID to Social Icon
    const getSocialIcon = (id: string) => {
        const size = 16;
        const className = "text-white/60";
        if (['MRBST', 'BEAST', 'CARRY', 'SAMAY'].includes(id)) return <Youtube size={size} className={className} />;
        if (['KAI', 'XQC', 'PEWDS'].includes(id)) return <Twitch size={size} className={className} />;
        if (['LOGAN'].includes(id)) return <Instagram size={size} className={className} />;
        if (['MKBHD'].includes(id)) return <Facebook size={size} className={className} />;
        if (['TECHB'].includes(id)) return <Twitter size={size} className={className} />;
        if (['SPEED'].includes(id)) return <Music size={size} className={className} />; // Music for TikTok proxy
        return <Activity size={size} className={className} />;
    };

    return (
        <Link href={`/markets/${market.id}`} className="block">
            <motion.div
                whileHover={{ y: -5, borderColor: isBullish ? 'rgba(34, 197, 94, 0.5)' : isBearish ? 'rgba(239, 68, 68, 0.5)' : 'rgba(0, 240, 255, 0.5)' }}
                className="glass-panel p-0 rounded-xl overflow-hidden group relative cursor-pointer border border-[var(--glass-border)] transition-colors duration-300"
            >
                {/* Dynamic Glow Effect */}
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-${isBullish ? 'green' : isBearish ? 'red' : 'cyan'}-500/20 blur-[60px] rounded-full pointer-events-none opacity-20 group-hover:opacity-60 transition-opacity duration-500`} />

                <div className="p-6 relative z-10">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 mb-1">
                                {getSocialIcon(market.id)}
                                <h3 className="text-lg font-bold text-white group-hover:text-[var(--neon-cyan)] transition-colors">
                                    {market.name}
                                </h3>
                            </div>
                            <p className="text-[10px] font-mono text-white/30 tracking-widest uppercase">{market.handle}</p>
                        </div>

                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border backdrop-blur-md shadow-lg ${isBullish
                            ? 'border-green-500/30 text-green-400 bg-green-500/10 shadow-green-500/10'
                            : isBearish
                                ? 'border-red-500/30 text-red-400 bg-red-500/10 shadow-red-500/10'
                                : 'border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/10'
                            }`}>
                            <span className={`relative flex h-2 w-2 mr-0.5`}>
                                {(isBullish || isBearish) && (
                                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isBullish ? 'bg-green-400' : 'bg-red-400'}`}></span>
                                )}
                                <span className={`relative inline-flex rounded-full h-2 w-2 ${isBullish ? 'bg-green-500' : isBearish ? 'bg-red-500' : 'bg-[var(--neon-cyan)]'}`}></span>
                            </span>
                            {market.status}
                        </div>
                    </div>

                    <div className="flex items-end gap-3 mb-6 mt-4">
                        <span className="text-3xl font-mono font-bold text-white tracking-tighter shadow-black drop-shadow-md">
                            ${market.price.toFixed(2)}
                        </span>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded mb-1.5 ${market.change_24h >= 0
                            ? 'text-green-950 bg-green-400'
                            : 'text-red-950 bg-red-400'
                            }`}>
                            {market.change_24h > 0 ? '+' : ''}{market.change_24h.toFixed(2)}%
                        </span>
                    </div>

                    {/* Sparkline Chart */}
                    <div className="h-20 w-[110%] -ml-[5%] mb-6 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id={`gradient-${market.id}`} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Area
                                    type="monotone"
                                    dataKey="val"
                                    stroke={color}
                                    strokeWidth={3}
                                    fill={`url(#gradient-${market.id})`}
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-3 opacity-90 group-hover:opacity-100 transition-opacity">
                        <button className="relative overflow-hidden group/btn flex justify-center items-center py-3 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg font-bold text-xs tracking-widest transition-all hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                            <span className="relative z-10">BUY KEY</span>
                        </button>
                        <button className="relative overflow-hidden group/btn flex justify-center items-center py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg font-bold text-xs tracking-widest transition-all hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                            <span className="relative z-10">SELL KEY</span>
                        </button>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
