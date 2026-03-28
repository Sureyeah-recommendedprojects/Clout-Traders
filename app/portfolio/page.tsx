'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Wallet, TrendingUp, AlertCircle } from 'lucide-react';

export default function PortfolioPage() {
    // Mock Data for "Demo" Portfolio
    const portfolioData = [
        { name: 'Long $TECHB', value: 4000, color: '#10B981' },
        { name: 'Short $LOGAN', value: 3000, color: '#EF4444' },
        { name: 'Long $SAMAY', value: 2500, color: '#D4AF37' },
        { name: 'USDC Reserve', value: 5500, color: '#333333' }
    ];

    const totalValue = 15000;
    const pnl = +1240.50;

    return (
        <main className="min-h-screen bg-[#030303] text-white">
            <Navbar />
            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-5xl font-serif font-bold mb-2">PORTFOLIO <span className="text-[#D4AF37]">.</span></h1>
                    <p className="text-white/50 tracking-widest uppercase text-sm">Your Reputation Derivatives Exposure</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Stats */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Total Balance Card */}
                        <div className="p-8 border border-white/5 bg-white/[0.02] rounded-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10">
                                <Wallet size={120} />
                            </div>
                            <h3 className="text-sm font-mono tracking-widest text-[#D4AF37] mb-2">TOTAL EQUITY</h3>
                            <div className="text-5xl font-mono font-bold mb-4">${totalValue.toLocaleString()}</div>
                            <div className="flex items-center gap-2 text-green-500 font-mono bg-green-500/10 inline-block px-3 py-1 rounded">
                                <TrendingUp size={16} />
                                +${pnl.toLocaleString()} (+8.2%)
                            </div>
                        </div>

                        {/* Positions Table */}
                        <div className="border border-white/5 rounded-2xl overflow-hidden bg-white/[0.02]">
                            <div className="p-6 border-b border-white/5">
                                <h3 className="font-bold text-lg">Active Positions</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                {portfolioData.slice(0, 3).map((item, i) => (
                                    <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="font-bold">{item.name}</span>
                                        </div>
                                        <div className="font-mono">${item.value.toLocaleString()}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Allocation Chart */}
                    <div className="p-8 border border-white/5 bg-white/[0.02] rounded-2xl flex flex-col justify-center items-center">
                        <h3 className="text-sm font-mono tracking-widest text-white/50 mb-6 w-full text-left">ALLOCATION</h3>
                        <div className="w-full h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={portfolioData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {portfolioData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#000', borderColor: '#333' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center mt-4">
                            <div className="text-xs text-white/30 flex items-center justify-center gap-2">
                                <AlertCircle size={12} />
                                <span>Demo Mode Active</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
