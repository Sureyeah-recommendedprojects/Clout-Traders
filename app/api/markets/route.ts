import { NextResponse } from 'next/server';

// --- MOCK DATA ---
const CREATORS = [
    { id: "MRBST", name: "MrBeast", handle: "$MRBST", base_price: 420.69 },
    { id: "LOGAN", name: "Logan Paul", handle: "$LOGAN", base_price: 88.33 },
    { id: "SPEED", name: "IShowSpeed", handle: "$SPEED", base_price: 99.99 },
    { id: "KAI", name: "Kai Cenat", handle: "$KAI", base_price: 210.50 },
    { id: "MKBHD", name: "Marques Brownlee", handle: "$MKBHD", base_price: 289.10 },
    { id: "CARRY", name: "CarryMinati", handle: "$CARRY", base_price: 150.00 },
    { id: "TECHB", name: "TechBurner", handle: "$TECHB", base_price: 142.52 },
    { id: "SAMAY", name: "Samay Raina", handle: "$SAMAY", base_price: 120.20 },
    { id: "BEAST", name: "Flying Beast", handle: "$BEAST", base_price: 95.78 },
    { id: "GURU", name: "Technical Guruji", handle: "$GURU", base_price: 180.45 },
    { id: "TANMAY", name: "Tanmay Bhat", handle: "$TANMAY", base_price: 135.00 },
    { id: "MOTIV", name: "Sandeep Maheshwari", handle: "$MOTIV", base_price: 200.00 },
    { id: "INSAN", name: "Triggered Insaan", handle: "$INSAN", base_price: 110.50 },
    { id: "BB", name: "BB Ki Vines", handle: "$BB", base_price: 160.30 },
    { id: "ROUND", name: "Round2Hell", handle: "$ROUND", base_price: 145.80 },
    { id: "MORTAL", name: "Mortal", handle: "$MORTAL", base_price: 105.40 },
    { id: "SCOUT", name: "Scout", handle: "$SCOUT", base_price: 98.20 },
    { id: "PHYSICS", name: "Physics Wallah", handle: "$PW", base_price: 250.00 },
];

const CREATOR_VIDEOS: Record<string, string[]> = {
    "MRBST": ["0e3GPea1Tyg", "YSoJPA8-oHc", "x9gXoz3S5kI"],
    "LOGAN": ["TYZPkSo0W5I", "u1YjKo6j_8g"],
    "SPEED": ["R-kM3w5Yj3Q", "7W0j8f3W8gI"],
    "KAI": ["A-n8x_3dZ-M", "x9gXoz3S5kI"],
    "MKBHD": ["Uf7s0lW8G4Q", "9t78g0U-1ms"],
    "TECHB": ["H7yW3k-KjY0", "2hX9Fj3qW7Q"],
    "CARRY": ["y1r5rC5F5tI", "da7vj3Wk-W0"],
    "SAMAY": ["QdW1j2j4Cqc"],
    "BEAST": ["zW1k2j3l4m5"],
};

export async function GET() {
    const markets = CREATORS.map((c) => {
        const volatility = (Math.random() * 5) - 2.5; // -2.5 to 2.5
        const price_change = (Math.random() * 20) - 10; // -10 to 10
        const current_price = c.base_price + (volatility * 5);

        let status = "STABLE";
        if (price_change > 5) status = "BULLISH";
        else if (price_change < -5) status = "BEARISH";

        // Video logic
        const video_ids = CREATOR_VIDEOS[c.id] || ["0e3GPea1Tyg"];
        const video_id = video_ids[Math.floor(Math.random() * video_ids.length)];
        // Use random start time 0-60s
        const video_url = `https://www.youtube.com/embed/${video_id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${video_id}&start=${Math.floor(Math.random() * 60)}`;

        return {
            ...c,
            price: Math.max(0.01, current_price),
            change_24h: price_change,
            volume: Math.floor(Math.random() * (50000000 - 1000000 + 1) + 1000000),
            status,
            video_url,
            chart_data: Array.from({ length: 20 }, () => c.base_price + (Math.random() * 20 - 10))
        };
    });

    return NextResponse.json(markets);
}
