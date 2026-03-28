'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SwipeableFeed from '@/components/SwipeableFeed';

export default function FeedPage() {
    const [markets, setMarkets] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMarkets = async () => {
            try {
                const res = await fetch('/api/markets');
                const data = await res.json();
                setMarkets(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch markets", error);
                setLoading(false);
            }
        };
        fetchMarkets();
    }, []);

    return (
        <div className="space-y-6 max-w-2xl mx-auto h-[calc(100vh-140px)] flex flex-col">
            {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-[var(--neon-gold)] font-mono animate-pulse tracking-widest">
                    <div className="w-12 h-12 border-2 border-t-[var(--neon-gold)] border-transparent rounded-full animate-spin mb-4" />
                    INITIALIZING FEED...
                </div>
            ) : (
                <>
                    {/* MISSION STATUS / TITLE */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-6 rounded-2xl border-l-4 border-l-red-500"
                    >
                        <h3 className="text-xl md:text-2xl font-bold font-serif italic mb-2 flex items-center gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                            LIVE: {markets[0]?.name || 'Market'} Analysis
                        </h3>
                        <p className="text-white/50 text-sm font-mono tracking-wider">
                            Real-time sentiment tracking for {markets[0]?.handle || '$OZY'}. Current volatility index is {Math.abs(markets[0]?.change_24h || 3.8).toFixed(2)}%.
                        </p>
                    </motion.div>

                    {/* FEED SECTION */}
                    <div className="flex-1 flex flex-col min-h-0">
                        <div className="relative z-10 mb-2 flex justify-between text-[10px] font-mono text-[var(--neon-cyan)] tracking-[0.2em]">
                            <span className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-[var(--neon-cyan)] rounded-full animate-pulse" />
                                QUICK_TRADE_TERMINAL
                            </span>
                            <span>CONNECTED</span>
                        </div>
                        <div className="flex-1 min-h-0 bg-black/40 rounded-3xl border border-[var(--glass-border)] shadow-2xl relative overflow-hidden">
                            <SwipeableFeed assets={markets} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
