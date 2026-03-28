'use client';
import { useEffect, useState, use } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, Activity, MessageSquare, Share2, Info } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data Generators for the specific asset
const generateChartData = (basePrice: number) => {
    let price = basePrice;
    return Array.from({ length: 100 }, (_, i) => {
        price = price + (Math.random() - 0.5) * 5;
        return {
            time: `${i}m`,
            price: Math.max(1, price),
            volume: Math.random() * 1000
        };
    });
};

export default function AssetPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use() for Next.js 15+ compatibility
    const { id } = use(params);

    // Convert URL encoded ID to display format (e.g., %24TECHB -> $TECHB)
    const assetId = decodeURIComponent(id).toUpperCase();

    const [data, setData] = useState<any[]>([]);
    const [price, setPrice] = useState(142.50);
    const [sentiment, setSentiment] = useState(85); // 0-100

    const [currency, setCurrency] = useState<'MON' | 'USDC'>('MON'); // Default to MON for Testnet

    useEffect(() => {
        // Simulate data fetching
        setData(generateChartData(140));
    }, []);

    const isGreen = data.length > 0 && data[data.length - 1].price >= data[0].price;
    const color = isGreen ? '#10B981' : '#EF4444';

    return (
        <main className="min-h-screen bg-[#030303] text-white">
            <Navbar />

            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-black rounded-xl flex items-center justify-center font-bold text-2xl border border-[#D4AF37]/30 shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                            {assetId.slice(0, 2)}
                        </div>
                        <div>
                            <h1 className="text-4xl font-serif font-bold flex items-center gap-3">
                                {assetId} <span className="text-sm bg-white/10 px-2 py-1 rounded text-white/50 font-sans tracking-wide">CREATOR BOND</span>
                            </h1>
                            <div className="flex items-center gap-4 mt-2 text-sm text-white/50 font-mono">
                                <span>MARKET CAP: $42.5M</span>
                                <span className="w-1 h-1 bg-white/20 rounded-full" />
                                <span>VOL: $1.2M/24H</span>
                                <span className="w-1 h-1 bg-white/20 rounded-full" />
                                <span className="text-[#D4AF37]">HOLDERS: 4,203</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-right">
                        <div className="text-5xl font-mono font-bold mb-1">${price.toFixed(2)}</div>
                        <div className={`flex items-center justify-end gap-2 ${isGreen ? 'text-green-500' : 'text-red-500'} font-mono`}>
                            {isGreen ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                            +12.5% (24H)
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Chart Area */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Chart Container */}
                        <div className="h-[500px] bg-white/[0.02] border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                            <div className="absolute top-4 left-6 flex gap-4 text-xs font-bold text-white/30 z-10">
                                <button className="hover:text-[#D4AF37] transition-colors">1H</button>
                                <button className="text-[#D4AF37]">1D</button>
                                <button className="hover:text-[#D4AF37] transition-colors">1W</button>
                                <button className="hover:text-[#D4AF37] transition-colors">1M</button>
                            </div>

                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="time" hide />
                                    <YAxis domain={['auto', 'auto']} orientation="right" tick={{ fill: '#333' }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#000', borderColor: '#333' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="price" stroke={color} fillOpacity={1} fill="url(#colorPrice)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Analysis / Sentiment */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <Activity size={16} className="text-[#D4AF37]" />
                                    SENITMENT ANALYSIS
                                </h3>
                                <div className="flex items-end gap-2 mb-2">
                                    <span className="text-4xl font-bold">{sentiment}</span>
                                    <span className="text-sm text-white/40 mb-1">/ 100</span>
                                </div>
                                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                                    <div className="bg-[#D4AF37] h-full rounded-full" style={{ width: `${sentiment}%` }} />
                                </div>
                                <p className="mt-4 text-sm text-white/50 leading-relaxed">
                                    Oracle nodes have detected a spike in positive mentions across Twitter and YouTube following the latest video release. Volatility expected.
                                </p>
                            </div>

                            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <Users size={16} className="text-[#D4AF37]" />
                                    TRADER ACTIVITY
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-white/50">Long/Short Ratio</span>
                                        <span className="text-green-500 font-bold">2.41</span>
                                    </div>
                                    <div className="flex w-full h-2 rounded-full overflow-hidden">
                                        <div className="bg-green-500 w-[70%]" />
                                        <div className="bg-red-500 w-[30%]" />
                                    </div>
                                    <div className="flex justify-between text-xs text-white/30 pt-1">
                                        <span>70% Bullish</span>
                                        <span>30% Bearish</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Entry Panel (Right Side) */}
                    <div className="bg-[#0A0A0A] border border-[#D4AF37]/20 rounded-2xl p-6 h-fit sticky top-24 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <div className="flex gap-2 mb-6 p-1 bg-white/5 rounded-lg border border-white/5">
                            <button className="flex-1 py-2 rounded-md bg-green-500/10 text-green-500 font-bold text-sm border border-green-500/20 hover:bg-green-500/20 transition-all">LONG</button>
                            <button className="flex-1 py-2 rounded-md hover:bg-red-500/10 text-white/40 hover:text-red-500 font-bold text-sm border border-transparent hover:border-red-500/20 transition-all">SHORT</button>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs text-white/40 mb-2">
                                    <label>Amount ({currency})</label>
                                    <span>Balance: {currency === 'MON' ? '12.5 MON' : '5,420.00 USDC'}</span>
                                </div>
                                <div className="relative">
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-right text-xl font-mono focus:outline-none focus:border-[#D4AF37] transition-all"
                                    />
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                        <button
                                            onClick={() => setCurrency('MON')}
                                            className={`text-xs font-bold px-2 py-1 rounded transition-colors ${currency === 'MON' ? 'bg-[#D4AF37] text-black' : 'bg-white/10 text-white/50 hover:bg-white/20'}`}
                                        >MON</button>
                                        <button
                                            onClick={() => setCurrency('USDC')}
                                            className={`text-xs font-bold px-2 py-1 rounded transition-colors ${currency === 'USDC' ? 'bg-[#2775CA] text-white' : 'bg-white/10 text-white/50 hover:bg-white/20'}`}
                                        >USDC</button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-sm text-white/40">
                                    <span>Leverage</span>
                                    <span className="text-[#D4AF37]">2x</span>
                                </div>
                                <input type="range" min="1" max="10" defaultValue="2" className="w-full accent-[#D4AF37] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
                                <div className="flex justify-between text-xs text-white/20 font-mono">
                                    <span>1x</span>
                                    <span>5x</span>
                                    <span>10x</span>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-white/40">Entry Price</span>
                                    <span className="font-mono">${price.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/40">Liquidation Price</span>
                                    <span className="font-mono text-red-500/70">${(price * 0.8).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/40">Fee</span>
                                    <span className="font-mono">0.1%</span>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all"
                            >
                                PLACE LONG ORDER
                            </motion.button>

                            <p className="text-center text-xs text-white/20 flex items-center justify-center gap-1">
                                <Info size={10} />
                                Powered by Monad Devnet
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}

