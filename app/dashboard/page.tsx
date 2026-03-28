'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import SwipeableFeed from '@/components/SwipeableFeed';
import MarketCard from '@/components/MarketCard';
import { Play, TrendingUp, Users, Radio, AlertTriangle } from 'lucide-react';

export default function Home() {
  const [markets, setMarkets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed');
  const [activeMarket, setActiveMarket] = useState<any>(null);

  // Fetch from Python Backend
  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const res = await fetch('/api/markets');
        const data = await res.json();
        setMarkets(data);

        // Update active market with fresh data but keep video playing (prevent iframe reload)
        setActiveMarket((prev: any) => {
          if (!prev) return data[0];
          const match = data.find((m: any) => m.id === prev.id);
          // Preserve existing video_url to avoid iframe refresh, update everything else
          return match ? { ...match, video_url: prev.video_url } : data[0];
        });

        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch markets", error);
        setLoading(false);
      }
    };

    fetchMarkets();
    const interval = setInterval(fetchMarkets, 3000); // Polling every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 pb-20">

      {/* HEADER: MISSION STATUS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Total Liquidity"
          value="$42,069,420"
          trend="+12%"
          color="text-[var(--neon-green)]"
        />
        <StatCard
          label="Active Traders"
          value="8,234"
          trend="+5%"
          color="text-[var(--neon-cyan)]"
        />
        <StatCard
          label="Volatility Index"
          value="HIGH"
          trend="WARNING"
          color="text-red-500"
        />
      </div>

      {/* ACTION BAR */}
      {/* ACTION BAR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-panel p-4 rounded-xl gap-4">
        <h2 className="text-xl font-serif font-bold text-white tracking-widest flex items-center gap-3">
          <span className="w-2 h-8 bg-[var(--neon-cyan)] rounded-full animate-pulse" />
          COMMAND CENTER
        </h2>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => setViewMode('feed')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-mono text-xs transition-colors ${viewMode === 'feed' ? 'bg-[var(--neon-cyan)] text-black font-bold' : 'bg-white/5 text-white/50'}`}
          >
            FEED_VIEW
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-mono text-xs transition-colors ${viewMode === 'grid' ? 'bg-[var(--neon-cyan)] text-black font-bold' : 'bg-white/5 text-white/50'}`}
          >
            GRID_VIEW
          </button>
        </div>
      </div>

      {/* FEED / STREAM SECTION */}
      {loading ? (
        <div className="h-[40vh] md:h-[60vh] flex flex-col items-center justify-center text-[var(--neon-cyan)] font-mono animate-pulse">
          <Radio size={48} className="mb-4" />
          INITIALIZING UPLINK...
        </div>
      ) : (
        <div className="relative">
          {viewMode === 'feed' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* LEFT: STREAM SIMULATION */}
              <div className="lg:col-span-2 space-y-4">
                <div className="aspect-video bg-black rounded-3xl border border-[var(--glass-border)] overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
                  {/* FAKE STREAM OVERLAY */}
                  <div className="absolute top-4 left-4 flex gap-2 z-20 pointer-events-none">
                    <div className="px-2 py-1 bg-red-600 text-white text-[10px] font-bold rounded flex items-center gap-1 animate-pulse">
                      <Radio size={10} /> LIVE
                    </div>
                    <div className="px-2 py-1 bg-black/50 backdrop-blur text-white text-[10px] font-bold rounded flex items-center gap-1">
                      <Users size={10} /> {(Math.random() * 50 + 10).toFixed(1)}K VIEWERS
                    </div>
                  </div>

                  {/* VIDEO PLAYER or PLACEHOLDER */}
                  {activeMarket?.video_url ? (
                    <div className="absolute inset-0 z-10">
                      <iframe
                        width="100%"
                        height="100%"
                        src={activeMarket.video_url}
                        title="Live Feed"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      ></iframe>
                      {/* Interaction Shield to allow clicking but maybe not interfering with stream look too much? 
                           其实 iframe intercepts clicks. But controls=0 makes it look like a stream. 
                       */}
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play size={64} className="text-white/20" />
                      <div className="text-[var(--neon-cyan)]/20 absolute bottom-4 text-xs font-mono tracking-widest text-center">
                        AWAITING SIGNAL INPUT
                        <br />
                        VIDEO FEED OFFLINE IN TEST MODE
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 pointer-events-none z-20" />
                </div>

                {/* STREAM TITLE INFO */}
                <div className="glass-panel p-6 rounded-2xl">
                  <h3 className="text-xl md:text-2xl font-bold font-serif italic mb-2">
                    {activeMarket ? `🔴 LIVE: ${activeMarket.name} Market Analysis` : "Loading Stream..."}
                  </h3>
                  <p className="text-white/50 text-sm">
                    {activeMarket
                      ? `Real-time sentiment tracking for ${activeMarket.handle}. Current volatility index is ${Math.abs(activeMarket.change_24h).toFixed(2)}%.`
                      : "Connecting to secure feed..."}
                  </p>
                </div>
              </div>

              {/* RIGHT: INTERACTIVE FEED (The User's Favorite Part) */}
              <div className="h-[600px] lg:h-[calc(100vh-200px)]">
                <div className="relative z-10 mb-2 flex justify-between text-xs font-mono text-[var(--neon-cyan)]">
                  <span>QUICK_TRADE_TERMINAL</span>
                  <span>CONNECTED</span>
                </div>
                <SwipeableFeed assets={markets} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {markets.map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, trend, color }: { label: string, value: string, trend: string, color: string }) {
  return (
    <div className="glass-panel p-6 rounded-xl relative overflow-hidden group">
      <div className={`absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity ${color}`}>
        <TrendingUp size={24} />
      </div>
      <div className="text-white/50 text-xs font-mono uppercase tracking-widest mb-2">{label}</div>
      <div className="text-2xl font-bold font-serif mb-1">{value}</div>
      <div className={`text-xs font-bold ${color}`}>{trend}</div>
    </div>
  );
}
