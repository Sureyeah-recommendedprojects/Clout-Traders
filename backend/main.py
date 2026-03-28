from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
import time

app = FastAPI(title="Clout-Traders API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Database of Creators
CREATORS = [
    # --- GLOBAL TITANS ---
    {"id": "MRBST", "name": "MrBeast", "handle": "$MRBST", "base_price": 420.69},
    {"id": "LOGAN", "name": "Logan Paul", "handle": "$LOGAN", "base_price": 88.33},
    {"id": "SPEED", "name": "IShowSpeed", "handle": "$SPEED", "base_price": 99.99},
    {"id": "KAI", "name": "Kai Cenat", "handle": "$KAI", "base_price": 210.50},
    {"id": "MKBHD", "name": "Marques Brownlee", "handle": "$MKBHD", "base_price": 289.10},

    # --- INDIAN POWERHOUSES (For LNMHacks) ---
    {"id": "CARRY", "name": "CarryMinati", "handle": "$CARRY", "base_price": 150.00},
    {"id": "TECHB", "name": "TechBurner", "handle": "$TECHB", "base_price": 142.52},
    {"id": "SAMAY", "name": "Samay Raina", "handle": "$SAMAY", "base_price": 120.20}, # Increased base price due to recent hype
    {"id": "BEAST", "name": "Flying Beast", "handle": "$BEAST", "base_price": 95.78},
    {"id": "GURU", "name": "Technical Guruji", "handle": "$GURU", "base_price": 180.45},
    {"id": "TANMAY", "name": "Tanmay Bhat", "handle": "$TANMAY", "base_price": 135.00},
    {"id": "MOTIV", "name": "Sandeep Maheshwari", "handle": "$MOTIV", "base_price": 200.00},
    {"id": "INSAN", "name": "Triggered Insaan", "handle": "$INSAN", "base_price": 110.50},
    {"id": "BB", "name": "BB Ki Vines", "handle": "$BB", "base_price": 160.30},
    {"id": "ROUND", "name": "Round2Hell", "handle": "$ROUND", "base_price": 145.80},
    {"id": "MORTAL", "name": "Mortal", "handle": "$MORTAL", "base_price": 105.40},
    {"id": "SCOUT", "name": "Scout", "handle": "$SCOUT", "base_price": 98.20},
    {"id": "PHYSICS", "name": "Physics Wallah", "handle": "$PW", "base_price": 250.00}, # EdTech Unicorn Founder
]

# Real YouTube Video IDs for "Live" simulation
CREATOR_VIDEOS = {
    "MRBST": ["0e3GPea1Tyg", "YSoJPA8-oHc", "x9gXoz3S5kI"], # MrBeast
    "LOGAN": ["TYZPkSo0W5I", "u1YjKo6j_8g"], # Logan Paul
    "SPEED": ["R-kM3w5Yj3Q", "7W0j8f3W8gI"], # IShowSpeed
    "KAI": ["A-n8x_3dZ-M", "x9gXoz3S5kI"], # Kai Cenat
    "MKBHD": ["Uf7s0lW8G4Q", "9t78g0U-1ms"], # MKBHD
    "TECHB": ["H7yW3k-KjY0", "2hX9Fj3qW7Q"], # TechBurner
    "CARRY": ["y1r5rC5F5tI", "da7vj3Wk-W0"], # CarryMinati
    "SAMAY": ["QdW1j2j4Cqc"],
    "BEAST": ["zW1k2j3l4m5"], # Flying Beast (placeholder if needed)
}

class VerificationRequest(BaseModel):
    market_id: str
    timestamp: int
    signature: str

import requests

# RapidAPI Configuration (Free Tier Key)
# RapidAPI Configuration (Free Tier Key)
RAPID_API_KEY = "cfb6c0e005msh57d37cec13ca948p1b670djsn3865c23acec4" # DEMO KEY
RAPID_API_HOST = "youtube138.p.rapidapi.com"
RAPID_API_INSTAGRAM_HOST = "instagram120.p.rapidapi.com"
RAPID_API_FACEBOOK_HOST = "facebook-scraper3.p.rapidapi.com"
RAPID_API_TWITCH_HOST = "twitch-scraper2.p.rapidapi.com"

RAPID_API_TWITTER_HOST = "twitter-api45.p.rapidapi.com"

def get_x_sentiment(rest_id: str):
    """Fetches REAL X (Twitter) Broadcast/Space status from RapidAPI"""
    url = f"https://{RAPID_API_TWITTER_HOST}/broadcast.php"
    
    querystring = {"rest_id": rest_id} # TechBurner ID (simulated or real if known)
    
    headers = {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": RAPID_API_TWITTER_HOST
    }
    
    try:
        response = requests.get(url, headers=headers, params=querystring, timeout=3)
        if response.status_code == 200:
            data = response.json()
            # Check if live
            is_live = data.get("live", False)
            
            print(f"[ORACLE] X (Twitter) ID {rest_id}: Live={is_live}")
            
            if is_live:
                return 20.0 # MASSIVE BOOST FOR GOING LIVE
            else: 
                return 0.0 # Neutral
    except Exception as e:
        print(f"[ORACLE] X API Failed: {e}")
        return 0.0
    return 0.0

def get_twitch_sentiment(channel_name: str):
    """Fetches REAL Twitch Clips stats from RapidAPI"""
    url = f"https://{RAPID_API_TWITCH_HOST}/api/channels/clips"
    
    querystring = {"channel": channel_name}
    
    headers = {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": RAPID_API_TWITCH_HOST
    }
    
    try:
        response = requests.get(url, headers=headers, params=querystring, timeout=3)
        if response.status_code == 200:
            data = response.json()
            # Analyze recent clips from top of list (usually most trending)
            try:
                top_clip = data.get("clips", [])[0]
                views = top_clip.get("view_count", 0)
                title = top_clip.get("title", "No Title")
                
                print(f"[ORACLE] Twitch @{channel_name} Top Clip: {views} views ('{title}')")
                
                if views > 50000:
                    return 8.0 # BULLISH (Twitch clips decay faster)
                elif views > 10000:
                    return 3.0 # STABLE
                else: 
                    return -1.0 # LOW ENERGY
            except Exception as e:
                print(f"[ORACLE] Twitch Parse Error: {e}")
                return 0.0
    except Exception as e:
        print(f"[ORACLE] Twitch API Failed: {e}")
        return 0.0
    return 0.0

def get_facebook_sentiment(query: str):
    """Fetches REAL Facebook Page stats from RapidAPI"""
    url = f"https://{RAPID_API_FACEBOOK_HOST}/search/pages"
    
    querystring = {"query": query}
    
    headers = {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": RAPID_API_FACEBOOK_HOST
    }
    
    try:
        response = requests.get(url, headers=headers, params=querystring, timeout=3)
        if response.status_code == 200:
            data = response.json()
            # Analyze page followers if available
            try:
                # Facebook scraper API structure varies, assuming list of results
                top_result = data.get("result", [])[0]
                followers = top_result.get("followers", 0)
                name = top_result.get("name", "Unknown")
                
                print(f"[ORACLE] Facebook '{name}': {followers} followers")
                
                # Check for massive follower count
                if followers > 10000000:
                    return 10.0 # VERY BULLISH
                elif followers > 1000000:
                    return 4.0 # BULLISH
                else: 
                    return 0.0 # NEUTRAL
            except Exception as e:
                print(f"[ORACLE] FB Parse Error: {e}")
                return 0.0
    except Exception as e:
        print(f"[ORACLE] FB API Failed: {e}")
        return 0.0
    return 0.0

RAPID_API_TIKTOK_HOST = "tiktok-api23.p.rapidapi.com"

def get_tiktok_sentiment(music_id: str):
    """Fetches REAL TikTok Viral Sound stats from RapidAPI (Proxy for creator trend)"""
    url = f"https://{RAPID_API_TIKTOK_HOST}/api/music/posts"
    
    querystring = {
        "musicId": music_id, # Using a known viral sound ID associated with the creator or generic
        "count": "30",
        "cursor": "0" 
    }
    
    headers = {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": RAPID_API_TIKTOK_HOST
    }
    
    try:
        response = requests.get(url, headers=headers, params=querystring, timeout=3)
        if response.status_code == 200:
            data = response.json()
            # Analyze play count of recent posts using this sound
            try:
                posts = data.get("aweme_list", [])
                if not posts: return 0.0
                
                total_plays = sum([p.get("statistics", {}).get("play_count", 0) for p in posts])
                avg_plays = total_plays / len(posts)
                
                print(f"[ORACLE] TikTok Sound {music_id}: Avg Plays per Post={avg_plays}")
                
                if avg_plays > 1000000:
                    return 15.0 # MEGA VIRAL
                elif avg_plays > 100000:
                    return 6.0 # VIRAL
                else: 
                    return 1.0 # MILD
            except Exception as e:
                print(f"[ORACLE] TikTok Parse Error: {e}")
                return 0.0
    except Exception as e:
        print(f"[ORACLE] TikTok API Failed: {e}")
        return 0.0
    return 0.0

# Caching mechanism to avoid rate limits
CACHE = {
    "last_update": 0,
    "prices": {}
}

@app.get("/api/markets")
def get_markets():
    global CACHE
    markets = []
    
    current_time = time.time()
    should_refresh_real_data = (current_time - CACHE["last_update"]) > 60 # Fetch every 60s
    
    if should_refresh_real_data:
        print("[ORACLE] Refreshing Real World Data via RapidAPI...")
        CACHE["last_update"] = current_time
        
        # 1. YouTube Data (MrBeast)
        mr_beast_boost = 0
        try:
             mr_beast_boost = get_real_sentiment("MRBST")
        except: pass
        CACHE["prices"]["MRBST"] = mr_beast_boost
        
        # 2. Instagram Data (Logan Paul)
        logan_boost = 0
        try:
            # ONLY ENABLE FOR DEMO - Consumes API
            logan_boost = get_instagram_sentiment("loganpaul")
        except: pass
        CACHE["prices"]["LOGAN"] = logan_boost
        
        # 3. Twitch Data (Kai Cenat)
        kai_boost = 0
        try:
            # ONLY ENABLE FOR DEMO - Consumes API
            kai_boost = get_twitch_sentiment("kaicenat") 
        except: pass
        CACHE["prices"]["KAI"] = kai_boost
        
        # 4. Facebook Data (MKBHD)
        mkbhd_boost = 0
        try:
            # ONLY ENABLE FOR DEMO - Consumes API
            mkbhd_boost = get_facebook_sentiment("Marques Brownlee")
        except: pass
        CACHE["prices"]["MKBHD"] = mkbhd_boost
        
        # 5. X (Twitter) Data (TechBurner)
        techb_boost = 0
        try:
            # Using Elon Musk's ID (44196397) as proxy due to API constraints
            techb_boost = get_x_sentiment("44196397") 
        except: pass
        CACHE["prices"]["TECHB"] = techb_boost
        
        # 6. TikTok Data (IShowSpeed)
        speed_boost = 0
        try:
            # Checking a viral sound ID (7224128604890990593 as provided) often used by Speed/Memes
            speed_boost = get_tiktok_sentiment("7224128604890990593")
        except: pass
        CACHE["prices"]["SPEED"] = speed_boost

    for c in CREATORS:
        # Defaults
        volatility = random.uniform(-2.5, 2.5)
        
        # Apply Real Oracle Data if available in Cache
        real_boost = 0
        if c["id"] == "MRBST":
            real_boost = CACHE["prices"].get("MRBST", 0)
        elif c["id"] == "LOGAN":
            real_boost = CACHE["prices"].get("LOGAN", 0)
        elif c["id"] == "KAI":
            real_boost = CACHE["prices"].get("KAI", 0)
        elif c["id"] == "MKBHD":
            real_boost = CACHE["prices"].get("MKBHD", 0)
        elif c["id"] == "TECHB":
            real_boost = CACHE["prices"].get("TECHB", 0)
        elif c["id"] == "SPEED":
            real_boost = CACHE["prices"].get("SPEED", 0)
            
        volatility += real_boost 
        
        price_change = random.uniform(-10, 10)
        current_price = c["base_price"] + volatility * 5
        
        status = "STABLE"
        if price_change > 5: status = "BULLISH"
        elif price_change < -5: status = "BEARISH"
        
        # Get Video URL
        video_ids = CREATOR_VIDEOS.get(c["id"], ["0e3GPea1Tyg"]) # Default ID
        video_id = random.choice(video_ids)
        video_url = f"https://www.youtube.com/embed/{video_id}?autoplay=1&mute=1&controls=0&loop=1&playlist={video_id}&start={random.randint(0, 60)}"

        markets.append({
            **c,
            "video_url": video_url,
            "price": max(0.01, current_price), 
            "change_24h": price_change,
            "volume": random.randint(1000000, 50000000),
            "status": status,
            "chart_data": [c["base_price"] + random.uniform(-10, 10) for _ in range(20)]
        })
    return markets 


@app.post("/api/verify")
def verify_oracle(data: VerificationRequest):
    # Mock verification logic for NodeOps
    if random.random() > 0.9:
        raise HTTPException(status_code=400, detail="Invalid Signature")
    return {
        "status": "VERIFIED",
        "node_ops_id": f"node_{random.randint(1000,9999)}",
        "timestamp": time.time(),
        "integrity": "100%"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
