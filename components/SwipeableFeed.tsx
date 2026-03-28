'use client';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import { useWriteContract, useWaitForTransactionReceipt, usePublicClient } from 'wagmi';
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { parseEther, stringToHex } from 'viem';
import { OZY_BOND_ADDRESS, OZY_BOND_ABI } from '@/config/contracts';

export default function SwipeableFeed({ assets }: { assets: any[] }) {
    return (
        <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory bg-transparent rounded-3xl border border-[var(--glass-border)] scrollbar-none">
            {assets.map((asset) => (
                <FeedItem key={asset.id} asset={asset} />
            ))}
        </div>
    );
};

const FeedItem = ({ asset }: { asset: any }) => {
    // Animation Logic for Swipe
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-10, 10]);
    const bgOpacity = useTransform(x, [-200, 0, 200], [0.5, 0, 0.5]);
    const overlayText = useTransform<number, string>(x, (value) => value > 50 ? "BUY" : value < -50 ? "SELL" : "");
    const overlayColor = useTransform(x, (value) => value > 50 ? "#22c55e" : value < -50 ? "#ef4444" : "transparent");

    // Integration Logic
    const { open } = useAppKit();
    const { isConnected } = useAppKitAccount();
    const { data: hash, writeContract, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });
    const publicClient = usePublicClient();

    const handleTrade = async (isBuy: boolean) => {
        if (!isConnected) {
            toast.error("Wallet Not Connected", { description: "Please connect your wallet to trade." });
            open();
            return;
        }

        try {
            // Encode the ID similarly to how backend/contract expects it
            const subjectId = stringToHex(asset.id, { size: 32 });

            if (isBuy) {
                let estimatedCost = parseEther("0.1"); // Default fallback higher (0.1 MON) - Contract refunds excess!

                try {
                    if (publicClient) {
                        // Fetch real price from contract
                        const price = await publicClient.readContract({
                            address: OZY_BOND_ADDRESS as `0x${string}`,
                            abi: OZY_BOND_ABI,
                            functionName: 'getBuyPriceAfterFee',
                            args: [subjectId, BigInt(1)]
                        }) as bigint;

                        // Add 20% buffer for slippage/price movement + gas variance
                        // The contract calculates exact needed amount, activates the subject if needed, and REFUNDS any excess Sent.
                        estimatedCost = (price * BigInt(120)) / BigInt(100);
                        console.log(`[Buy] Price fetched: ${price}, Sending with buffer: ${estimatedCost}`);
                    }
                } catch (e) {
                    console.warn("Failed to fetch dynamic price, using fallback", e);
                }

                writeContract({
                    address: OZY_BOND_ADDRESS as `0x${string}`,
                    abi: OZY_BOND_ABI,
                    functionName: 'buyKeys',
                    args: [subjectId, BigInt(1)],
                    value: estimatedCost
                }, {
                    onSuccess: () => toast.info("Transaction Sent...", { description: "Buying 1 Key (Excess MON refunded)" }),
                    onError: (err) => toast.error("Transaction Failed", { description: err.message })
                });
            } else {
                writeContract({
                    address: OZY_BOND_ADDRESS as `0x${string}`,
                    abi: OZY_BOND_ABI,
                    functionName: 'sellKeys',
                    args: [subjectId, BigInt(1)]
                }, {
                    onSuccess: () => toast.info("Transaction Sent...", { description: "Selling 1 Key on Monad Testnet" }),
                    onError: (err) => toast.error("Transaction Failed", { description: err.message })
                });
            }
        } catch (error) {
            console.error(error);
            toast.error("Error", { description: "Failed to prepare transaction" });
        }
    };

    // Generate pseudo-random gradient for missing images
    const gradientColors = [
        'from-purple-900 via-black to-black',
        'from-blue-900 via-black to-black',
        'from-[#D4AF37]/40 via-black to-black',
        'from-green-900 via-black to-black'
    ];
    const randomGradient = gradientColors[Math.floor(Math.random() * gradientColors.length)];

    // Mini sparkline data
    const chartData = asset.chart_data?.map((val: number, i: number) => ({ i, val })) || [];

    return (
        <div className="h-full w-full snap-center relative flex items-center justify-center p-4">
            <motion.div
                style={{ x, rotate }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(e, { offset, velocity }) => {
                    if (offset.x > 100) handleTrade(true);
                    if (offset.x < -100) handleTrade(false);
                }}
                className="w-full h-full bg-[#111] border border-white/10 rounded-3xl relative overflow-hidden shadow-2xl"
            >
                {/* BACKGROUND GRADIENT / IMAGE */}
                <div className={`absolute inset-0 bg-gradient-to-b ${randomGradient} opacity-60`} />
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay" />

                {/* OVERLAY INDICATOR (SWIPE) */}
                <motion.div
                    style={{ opacity: bgOpacity, backgroundColor: overlayColor }}
                    className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none mix-blend-overlay"
                >
                    <motion.h1 className="text-8xl font-black italic tracking-tighter text-white uppercase opacity-50">
                        {overlayText}
                    </motion.h1>
                </motion.div>

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col h-full justify-between p-4 md:p-6 lg:p-4 xl:p-6 pb-6 md:pb-8">
                    {/* Top Bar */}
                    <div className="flex justify-between items-start pt-2">
                        <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[10px] md:text-xs font-mono tracking-widest text-white/60">
                            LIVE ORACLE FEED
                        </div>
                        <div className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-bold border ${asset.status === 'BULLISH' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
                            {asset.status}
                        </div>
                    </div>

                    {/* Main Info */}
                    <div className="mb-4 md:mb-8 lg:mb-4 xl:mb-8">
                        {/* Sparkline Behind */}
                        <div className="absolute bottom-32 left-0 right-0 h-48 opacity-30 pointer-events-none">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id={`grad-${asset.id}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.5} />
                                            <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        type="basis"
                                        dataKey="val"
                                        stroke="#D4AF37"
                                        fill={`url(#grad-${asset.id})`}
                                        strokeWidth={3}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <h2 className="text-3xl md:text-6xl lg:text-4xl xl:text-5xl font-black font-serif italic tracking-tighter leading-none mb-1 md:mb-2 break-words text-shadow-sm">
                            {asset.name}
                        </h2>
                        <p className="text-xs md:text-lg lg:text-sm xl:text-lg text-white/50 tracking-widest font-mono mb-2 md:mb-6 lg:mb-4 xl:mb-6">{asset.handle}</p>

                        <div className="flex items-end gap-2 md:gap-3 mb-4 md:mb-8 lg:mb-6 xl:mb-8">
                            <div className="text-4xl md:text-7xl lg:text-5xl xl:text-6xl font-mono font-bold tracking-tighter">
                                ${asset.price.toFixed(2)}
                            </div>
                            <div className={`text-sm md:text-xl lg:text-lg font-bold mb-1 md:mb-2 lg:mb-1 flex items-center ${asset.change_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {asset.change_24h > 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                                {Math.abs(asset.change_24h).toFixed(2)}%
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => handleTrade(true)}
                                disabled={isPending || isConfirming}
                                className="py-3 md:py-4 lg:py-3 xl:py-4 bg-[#22c55e] text-black font-black text-lg md:text-xl lg:text-lg xl:text-xl tracking-widest rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-105 transition-transform active:scale-95 disabled:opacity-50 disabled:scale-100"
                            >
                                {isPending ? 'SIGNING...' : isConfirming ? 'MINING...' : 'BUY KEY'}
                            </button>
                            <button
                                onClick={() => handleTrade(false)}
                                disabled={isPending || isConfirming}
                                className="py-3 md:py-4 lg:py-3 xl:py-4 bg-[#ef4444] text-black font-black text-lg md:text-xl lg:text-lg xl:text-xl tracking-widest rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:scale-105 transition-transform active:scale-95 disabled:opacity-50 disabled:scale-100"
                            >
                                {isPending ? 'SIGNING...' : isConfirming ? 'MINING...' : 'SELL KEY'}
                            </button>
                        </div>
                        <div className="flex justify-between items-center mt-4 px-2">
                            <p className="text-[10px] md:text-xs text-white/30 font-mono">
                                SWIPE RIGHT TO BUY • LEFT TO SELL
                            </p>
                            <p className="text-[10px] text-[var(--neon-gold)] font-mono opacity-60">
                                GAME FEE: 5%
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
