'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, Swords, Trophy, Users, TrendingUp, Search, Plus, Clock, 
  BarChart2, PieChart, UserCheck, Image as ImageIcon, EyeOff, Crosshair, 
  Activity, Globe, Lock, SlidersHorizontal, ArrowUpDown, RefreshCw, AlertCircle
} from 'lucide-react';

// ==========================================
// SECURITY & DATA ADAPTER LAYER 
// ==========================================
const sanitizeInput = (input: string): string => {
  return input.replace(/[^a-zA-Z0-9 ]/g, '').substring(0, 50);
};

// ==========================================
// MOCK DATA CONTEXT
// ==========================================
const currentUser = {
  handle: "TraderJoe99", avatarSelection: "07", isPro: true,
  lifetimeROI: 14.25, winRate: 70, wins: 28, losses: 12,
  bestStock: { ticker: "NVDA", roi: 142.5 },
  worstStock: { ticker: "GME", roi: -85.2 }
};

const topRivals = [
  { handle: "MikeTheBull", wins: 5, losses: 2, streak: "+3 W" },
  { handle: "Sarah_Finance", wins: 3, losses: 4, streak: "-1 L" },
  { handle: "dhdanny", wins: 8, losses: 1, streak: "+7 W" }
];

const portfolioConcentration = [
  { ticker: "NVDA", percentage: 45, colorHex: "#10b981", tailwindBg: "bg-emerald-500" },
  { ticker: "AAPL", percentage: 30, colorHex: "#3b82f6", tailwindBg: "bg-blue-500" },
  { ticker: "TSLA", percentage: 15, colorHex: "#f97316", tailwindBg: "bg-orange-500" },
  { ticker: "OTHER", percentage: 10, colorHex: "#52525b", tailwindBg: "bg-zinc-600" }
];

let cumulativePercent = 0;
const pieChartGradient = portfolioConcentration.map(item => {
  const start = cumulativePercent;
  cumulativePercent += item.percentage;
  return `${item.colorHex} ${start}% ${cumulativePercent}%`;
}).join(', ');

const completedMatchesTape = [
  { id: "c1", name: "May Tech Scramble", type: "1v1", opponent: "MikeTheBull", outcome: "VICTORY", finalROI: "+12.4%", date: "May 15, 2026" },
  { id: "c2", name: "WSB Weekly YOLO", type: "Group", opponent: "4,201 Players", outcome: "DEFEAT", finalROI: "-45.2%", date: "Jun 02, 2026" },
];

const activeBattles = [
  { 
    id: "b1", type: "1V1", name: "Grudge Match", opponent: "MikeTheBull", timeRemaining: "04:30:00", startingBankroll: 10000, playerValue: 11250, oppValue: 9760, fogOfWar: "FULL_HIDDEN",
    holdings: [
      { ticker: "NVDA", shares: 10, avgPrice: 800.00, currentPrice: 850.50 },
      { ticker: "CASH", shares: 1, avgPrice: 2745.00, currentPrice: 2745.00 }
    ]
  },
  { 
    id: "b2", type: "GROUP", name: "Q2 Office Smackdown", opponent: "8 Players", timeRemaining: "14 Days", startingBankroll: 50000, playerValue: 47900, oppValue: 59250, fogOfWar: "TICKERS_ONLY",
    participants: [
      { handle: "Sarah_Finance", value: 59250, return: 18.5 },
      { handle: "MikeTheBull", value: 52000, return: 4.0 },
      { handle: "TraderJoe99", value: 47900, return: -4.2 },
      { handle: "Accounting_Bob", value: 38000, return: -24.0 }
    ],
    holdings: [
      { ticker: "AAPL", shares: 100, avgPrice: 175.00, currentPrice: 172.00 },
      { ticker: "CASH", shares: 1, avgPrice: 30700.00, currentPrice: 30700.00 }
    ]
  }
];

const globalLeaderboard: any[] = [
  { rank: 1, handle: "OptionsKing", wins: 142, roi: 342.1, winRate: 82, bestMonth: 45.2, bestQuarter: 112.5, bestYear: 342.1 },
  { rank: 2, handle: "ValueInvestor", wins: 89, roi: 289.4, winRate: 78, bestMonth: 12.1, bestQuarter: 44.0, bestYear: 180.2 },
  { rank: 3, handle: "WhaleAlert", wins: 210, roi: 210.8, winRate: 75, bestMonth: 88.4, bestQuarter: 90.1, bestYear: 210.8 },
  { rank: 4, handle: "TraderJoe99", wins: 28, roi: 14.2, winRate: 70, bestMonth: 18.5, bestQuarter: 22.1, bestYear: 14.2 },
  { rank: 5, handle: "IndexEnjoyer", wins: 405, roi: 8.1, winRate: 95, bestMonth: 2.1, bestQuarter: 5.5, bestYear: 8.1 }
];

const networkFriends = [
  { id: "f1", handle: "MikeTheBull", status: "ONLINE", roi: 8.4, winRate: 65 },
  { id: "f2", handle: "Sarah_Finance", status: "OFFLINE", roi: 22.1, winRate: 72 },
  { id: "f3", handle: "DravenMain", status: "ONLINE", roi: -12.5, winRate: 41 },
];

// ==========================================
// MAIN APP ROUTER
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedArenaId, setSelectedArenaId] = useState(activeBattles[0].id);

  // Added TypeScript definitions to the props here
  const GlobalHeader = ({ title, showNewBattle = true }: { title: string, showNewBattle?: boolean }) => (
    <header className="flex justify-between items-end pb-4 border-b border-zinc-800/50 mb-8">
      <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
      {showNewBattle && (
        <button onClick={() => setActiveTab('matchmaking')} className="bg-white text-black text-sm font-bold py-2 px-5 rounded-md hover:bg-zinc-200 transition-colors flex items-center gap-2">
          <Plus size={16} /> New Battle
        </button>
      )}
    </header>
  );

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-300 font-sans selection:bg-blue-500/30 overflow-hidden">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-zinc-800 bg-[#09090b] flex flex-col justify-between shrink-0 z-20">
        <div>
          <div className="p-6">
            <h1 className="text-xl font-bold text-white flex items-center gap-2 tracking-tight">
              <Swords size={20} className="text-zinc-400" /> STOCK_BATTLE
            </h1>
          </div>
          <nav className="px-4 space-y-1">
            <NavItem icon={<LayoutDashboard size={18} />} label="Command Center" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <NavItem icon={<Crosshair size={18} />} label="Active Arenas" active={activeTab === 'arenas'} onClick={() => setActiveTab('arenas')} />
            <NavItem icon={<BarChart2 size={18} />} label="Leaderboards" active={activeTab === 'leaderboards'} onClick={() => setActiveTab('leaderboards')} />
            <NavItem icon={<Users size={18} />} label="Network" active={activeTab === 'network'} onClick={() => setActiveTab('network')} />
          </nav>
        </div>
        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="h-8 w-8 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs text-zinc-500 border border-zinc-700"><ImageIcon size={16} /></div>
            <div>
              <p className="text-sm text-white font-medium">{currentUser.handle}</p>
              <p className="text-xs text-zinc-500 font-mono">Rank #4 Global</p>
            </div>
          </div>
        </div>
      </aside>

      {/* DYNAMIC MAIN CONTENT ROUTING */}
      <main className="flex-1 overflow-y-auto relative bg-[#09090b]">
        {activeTab === 'dashboard' && <DashboardView setActiveTab={setActiveTab} />}
        {activeTab === 'arenas' && <ArenaView battles={activeBattles} selectedId={selectedArenaId} onSelect={setSelectedArenaId} setActiveTab={setActiveTab} />}
        {activeTab === 'leaderboards' && (
          <div className="p-8 lg:p-12 max-w-6xl mx-auto">
            <GlobalHeader title="Leaderboards" />
            <LeaderboardView />
          </div>
        )}
        {activeTab === 'network' && (
          <div className="p-8 lg:p-12 max-w-5xl mx-auto">
            <GlobalHeader title="Network & Rivals" />
            <NetworkView />
          </div>
        )}
        {activeTab === 'matchmaking' && (
          <div className="p-8 lg:p-12 max-w-4xl mx-auto">
            <GlobalHeader title="Configure Deployment" showNewBattle={false} />
            <MatchmakingView onCancel={() => setActiveTab('dashboard')} onDeploy={() => setActiveTab('arenas')} />
          </div>
        )}
      </main>
    </div>
  );
}

// ==========================================
// VIEW 2: ACTIVE ARENAS (WITH LIVE ALPACA API)
// ==========================================
function ArenaView({ battles, selectedId, onSelect, setActiveTab }: { battles: any[], selectedId: string, onSelect: (id: string) => void, setActiveTab: (tab: string) => void }) {
  const activeBattle = battles.find(b => b.id === selectedId);
  const [tradeAction, setTradeAction] = useState('BUY');
  
  // LIVE TRADING STATE
  const [tickerInput, setTickerInput] = useState('');
  const [sharesInput, setSharesInput] = useState('');
  const [livePrice, setLivePrice] = useState<number | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [apiMessage, setApiMessage] = useState('');

  if (!activeBattle) return null;
  const playerReturn = ((activeBattle.playerValue - activeBattle.startingBankroll) / activeBattle.startingBankroll) * 100;

  // ==========================================
  // ⚠️ DANGER ZONE: PASTE YOUR ALPACA KEYS HERE ⚠️
  // ==========================================
  const fetchLivePrice = async () => {
    if (!tickerInput) return;
    setIsFetching(true);
    setApiMessage('');
    setLivePrice(null);

    const API_KEY = "PKB3S4PYF2CPNDCO4TVQ4OTRHF";
    const API_SECRET = "jMrKatNGVXUXq9wSoKMqME9DybRkZj5KgRqUVqdwCGp";
    
    try {
      const formattedTicker = sanitizeInput(tickerInput).toUpperCase();
      const response = await fetch(`https://data.alpaca.markets/v2/stocks/trades/latest?symbols=${formattedTicker}`, {
        method: 'GET',
        headers: {
          'APCA-API-KEY-ID': API_KEY,
          'APCA-API-SECRET-KEY': API_SECRET,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error("Failed to fetch. Check ticker symbol or API keys.");
      }

      const data = await response.json();
      const tradeData = data.trades[formattedTicker];

      if (tradeData && tradeData.p) {
        setLivePrice(tradeData.p);
        setApiMessage(`Success: Live data connected.`);
      } else {
        setApiMessage("Ticker not found on Alpaca.");
      }
    } catch (error: any) {
      setApiMessage(error.message);
    } finally {
      setIsFetching(false);
    }
  };

  const projectedCost = livePrice && sharesInput ? (livePrice * Number(sharesInput)).toFixed(2) : "0.00";

  return (
    <div className="flex h-full">
      <div className="w-80 border-r border-zinc-800 bg-[#0c0c0e] flex flex-col shrink-0">
        <div className="p-6 border-b border-zinc-800/50 flex justify-between items-center">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Deployments</h2>
          <button onClick={() => setActiveTab('matchmaking')} className="text-zinc-400 hover:text-white"><Plus size={16}/></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {battles.map(battle => (
            <button key={battle.id} onClick={() => { onSelect(battle.id); setLivePrice(null); setTickerInput(''); setSharesInput(''); }} className={`w-full text-left p-4 rounded-lg border transition-all ${selectedId === battle.id ? 'bg-zinc-800/80 border-zinc-600 shadow-lg' : 'bg-[#0f0f11] border-zinc-800/50 hover:border-zinc-700'}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{battle.type}</span>
                <span className="flex items-center gap-1 text-[10px] font-mono text-zinc-400"><Clock size={10} /> {battle.timeRemaining}</span>
              </div>
              <h3 className={`font-medium ${selectedId === battle.id ? 'text-white' : 'text-zinc-300'}`}>{battle.name}</h3>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <header className="flex justify-between items-end pb-6 border-b border-zinc-800/50">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white tracking-tight">{activeBattle.name}</h1>
                {activeBattle.fogOfWar !== 'VISIBLE' && (
                  <span className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    <EyeOff size={12} /> {activeBattle.fogOfWar === 'TICKERS_ONLY' ? 'Tickers Only (No Values)' : 'Fully Hidden'}
                  </span>
                )}
              </div>
              <p className="text-sm text-zinc-500 font-mono">Bankroll: ${activeBattle.startingBankroll.toLocaleString()} • Closes in: {activeBattle.timeRemaining}</p>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <section className="lg:col-span-2 space-y-4">
              <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2"><Activity size={16} className="text-zinc-500" />Active Holdings</h2>
              <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-zinc-900/50 border-b border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                      <th className="p-4 font-medium">Asset</th><th className="p-4 font-medium text-right">Shares</th><th className="p-4 font-medium text-right">Avg Cost</th><th className="p-4 font-medium text-right">Current</th><th className="p-4 font-medium text-right">Return</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50">
                    {activeBattle.holdings.map((stock: any, i: number) => {
                      const returnPct = stock.ticker === 'CASH' ? 0 : ((stock.currentPrice - stock.avgPrice) / stock.avgPrice) * 100;
                      return (
                        <tr key={i} className="hover:bg-zinc-900/30 transition-colors">
                          <td className="p-4 font-mono font-bold text-white">{stock.ticker}</td>
                          <td className="p-4 text-right font-mono text-sm text-zinc-400">{stock.ticker === 'CASH' ? '-' : stock.shares}</td>
                          <td className="p-4 text-right font-mono text-sm text-zinc-400">${stock.avgPrice.toFixed(2)}</td>
                          <td className="p-4 text-right font-mono text-sm text-white">${stock.currentPrice.toFixed(2)}</td>
                          <td className={`p-4 text-right font-mono text-sm font-bold ${returnPct > 0 ? 'text-emerald-500' : returnPct < 0 ? 'text-red-500' : 'text-zinc-600'}`}>{stock.ticker === 'CASH' ? '-' : `${returnPct > 0 ? '+' : ''}${returnPct.toFixed(2)}%`}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
            
            <section className="space-y-4">
              <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Live Trade Desk</h2>
              <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg p-5 space-y-5">
                
                <div className="flex bg-zinc-900 border border-zinc-800 rounded-md p-1">
                  <button onClick={() => setTradeAction('BUY')} className={`flex-1 text-xs font-bold uppercase tracking-widest py-2 rounded transition-colors ${tradeAction === 'BUY' ? 'bg-emerald-500/20 text-emerald-500' : 'text-zinc-500 hover:text-zinc-300'}`}>Buy</button>
                  <button onClick={() => setTradeAction('SELL')} className={`flex-1 text-xs font-bold uppercase tracking-widest py-2 rounded transition-colors ${tradeAction === 'SELL' ? 'bg-red-500/20 text-red-500' : 'text-zinc-500 hover:text-zinc-300'}`}>Sell</button>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1 block">Ticker Symbol</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                      <input 
                        type="text" 
                        value={tickerInput}
                        onChange={(e) => { setTickerInput(e.target.value); setLivePrice(null); }}
                        placeholder="EX: AAPL" 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded py-2.5 pl-9 pr-3 text-sm text-white font-mono focus:outline-none focus:border-blue-500 transition-colors uppercase" 
                      />
                    </div>
                    <button 
                      onClick={fetchLivePrice}
                      disabled={isFetching || !tickerInput}
                      className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white px-3 rounded flex items-center justify-center transition-colors"
                    >
                      <RefreshCw size={14} className={isFetching ? "animate-spin text-blue-400" : ""} />
                    </button>
                  </div>
                  
                  {livePrice && (
                    <div className="mt-2 flex justify-between items-center bg-blue-500/10 border border-blue-500/30 p-2 rounded">
                      <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Market Price:</span>
                      <span className="text-sm font-mono font-bold text-white">${livePrice.toFixed(2)}</span>
                    </div>
                  )}
                  {apiMessage && !livePrice && (
                    <div className="mt-2 flex items-start gap-2 text-[10px] text-red-400 font-mono">
                      <AlertCircle size={12} className="shrink-0 mt-0.5" />
                      <p>{apiMessage}</p>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-end mb-1">
                     <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block">Shares (Whole Only)</label>
                  </div>
                  <input 
                    type="number" 
                    min="1" step="1" 
                    value={sharesInput}
                    onChange={(e) => setSharesInput(e.target.value)}
                    placeholder="0" 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2.5 px-4 text-sm text-white font-mono focus:outline-none focus:border-blue-500 transition-colors" 
                  />
                </div>

                <div className="pt-2 border-t border-zinc-800/50 flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Projected Total</span>
                  <span className="text-lg font-mono font-bold text-white">${projectedCost}</span>
                </div>

                <button 
                  disabled={!livePrice || !sharesInput}
                  className={`w-full py-3 rounded-md font-bold uppercase tracking-widest text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${tradeAction === 'BUY' ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-red-600 hover:bg-red-500 text-white'}`}
                >
                  Execute {tradeAction} Order
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// VIEW 1: COMMAND CENTER (DASHBOARD)
// ==========================================
function DashboardView({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  return (
    <div className="p-8 lg:p-12 max-w-6xl mx-auto space-y-8">
      <header className="flex justify-between items-end pb-4 border-b border-zinc-800/50">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/50 to-emerald-900/50"></div>
            <ImageIcon size={24} className="text-zinc-400 relative z-10" />
            {currentUser.isPro && <div className="absolute bottom-0 w-full bg-blue-600/80 text-[8px] font-bold text-white text-center py-0.5 tracking-widest z-20">PRO</div>}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{currentUser.handle}</h2>
            <p className="text-sm text-zinc-500 flex items-center gap-2"><Trophy size={14} className="text-yellow-600" />3x Tech Sector Champion</p>
          </div>
        </div>
        <button onClick={() => setActiveTab('matchmaking')} className="bg-white text-black text-sm font-bold py-2 px-5 rounded-md hover:bg-zinc-200 transition-colors flex items-center gap-2"><Plus size={16} />New Battle</button>
      </header>
      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Lifetime ROI" value={`+${currentUser.lifetimeROI}%`} isPositive={true} />
        <StatCard label="Career Record" value={`${currentUser.wins}W - ${currentUser.losses}L`} isNeutral={true} subtitle={`Win Rate: ${currentUser.winRate}%`} />
        
        <div className="bg-[#0f0f11] border border-zinc-800 p-6 rounded-lg flex flex-col justify-between">
          <p className="text-xs text-zinc-500 uppercase tracking-widest mb-4 font-semibold">Lifetime Extremes</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-zinc-400 font-mono">Best: <span className="text-white font-bold">{currentUser.bestStock.ticker}</span></span>
              <span className="text-sm font-mono font-bold text-emerald-500">+{currentUser.bestStock.roi}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-zinc-400 font-mono">Worst: <span className="text-white font-bold">{currentUser.worstStock.ticker}</span></span>
              <span className="text-sm font-mono font-bold text-red-500">{currentUser.worstStock.roi}%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2"><UserCheck size={16} className="text-zinc-500" />Rivalry Ledger (Top 3)</h3>
          <div className="space-y-3">
            {topRivals.map((rival, idx) => (
              <div key={idx} className="flex justify-between items-center bg-zinc-900/30 border border-zinc-800/60 rounded p-3 font-mono text-sm">
                <span className="text-zinc-300 font-sans font-medium">{rival.handle}</span>
                <div className="flex items-center gap-4">
                  <span className="text-zinc-500">{rival.wins}W - {rival.losses}L</span>
                  <span className={`text-xs px-2 py-0.5 rounded font-bold ${rival.streak.includes('W') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>{rival.streak}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2"><PieChart size={16} className="text-zinc-500" />My Global Stocks</h3>
          <div className="flex items-center gap-8 pt-2">
            <div className="relative w-28 h-28 shrink-0 rounded-full shadow-lg" style={{ background: `conic-gradient(${pieChartGradient})` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#0f0f11] rounded-full"></div>
            </div>
            <div className="flex-1 space-y-2">
              {portfolioConcentration.map((item, i) => (
                <div key={i} className="flex justify-between text-xs font-mono">
                  <div className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-sm ${item.tailwindBg}`} /><span className="text-zinc-400 font-sans">{item.ticker}</span></div>
                  <span className="text-white font-medium">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// VIEW 3: ADVANCED LEADERBOARDS
// ==========================================
function LeaderboardView() {
  const [scope, setScope] = useState('GLOBAL');
  const [sortKey, setSortKey] = useState('roi');
  const [sortDir, setSortDir] = useState('desc');

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sortedData = [...globalLeaderboard].sort((a, b) => {
    if (a[sortKey] < b[sortKey]) return sortDir === 'asc' ? -1 : 1;
    if (a[sortKey] > b[sortKey]) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const SortHeader = ({ label, sortValue }: { label: string, sortValue: string }) => (
    <th onClick={() => handleSort(sortValue)} className="p-4 font-medium text-right cursor-pointer hover:text-white transition-colors group">
      <div className="flex items-center justify-end gap-1">
        {label}
        <ArrowUpDown size={12} className={`opacity-0 group-hover:opacity-100 transition-opacity ${sortKey === sortValue ? 'opacity-100 text-blue-400' : ''}`} />
      </div>
    </th>
  );

  return (
    <div className="space-y-6">
      <div className="flex bg-[#0f0f11] border border-zinc-800 rounded-lg p-1 w-fit">
        <button onClick={() => setScope('GLOBAL')} className={`px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-colors ${scope === 'GLOBAL' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>Global</button>
        <button onClick={() => setScope('FRIENDS')} className={`px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-colors ${scope === 'FRIENDS' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>Network</button>
      </div>
      <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          <thead>
            <tr className="bg-zinc-900/50 border-b border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
              <th className="p-4 font-medium w-16">Rank</th>
              <th className="p-4 font-medium">Trader</th>
              <SortHeader label="Wins" sortValue="wins" />
              <SortHeader label="Win Rate" sortValue="winRate" />
              <SortHeader label="Best 1M" sortValue="bestMonth" />
              <SortHeader label="Best 1Q" sortValue="bestQuarter" />
              <SortHeader label="Best 1Y" sortValue="bestYear" />
              <SortHeader label="Life ROI" sortValue="roi" />
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {sortedData.map((user, idx) => (
              <tr key={user.handle} className={`hover:bg-zinc-900/30 transition-colors ${user.handle === currentUser.handle ? 'bg-blue-900/10' : ''}`}>
                <td className="p-4 font-mono font-bold text-zinc-500">#{idx + 1}</td>
                <td className="p-4 font-sans font-medium text-white flex items-center gap-2">
                  {user.handle} {user.handle === currentUser.handle && <span className="bg-blue-600 text-[9px] px-1.5 py-0.5 rounded text-white uppercase tracking-widest font-bold">You</span>}
                </td>
                <td className="p-4 text-right font-mono text-sm text-zinc-400">{user.wins}</td>
                <td className="p-4 text-right font-mono text-sm text-zinc-400">{user.winRate}%</td>
                <td className="p-4 text-right font-mono text-sm text-emerald-500/70">+{user.bestMonth}%</td>
                <td className="p-4 text-right font-mono text-sm text-emerald-500/80">+{user.bestQuarter}%</td>
                <td className="p-4 text-right font-mono text-sm text-emerald-500/90">+{user.bestYear}%</td>
                <td className={`p-4 text-right font-mono text-sm font-bold ${user.roi >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{user.roi > 0 ? '+' : ''}{user.roi}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// VIEW 4: NETWORK (FRIENDS)
// ==========================================
function NetworkView() {
  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
        <input type="text" placeholder="SEARCH NETWORK BY HANDLE..." className="w-full bg-[#0f0f11] border border-zinc-800 rounded-lg py-4 pl-12 pr-4 text-sm text-white font-mono focus:outline-none focus:border-zinc-600 transition-colors placeholder:text-zinc-600" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {networkFriends.map(friend => (
          <div key={friend.id} className="bg-[#0f0f11] border border-zinc-800 rounded-lg p-5 flex items-center justify-between hover:border-zinc-700 transition-colors">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center border border-zinc-700"><ImageIcon size={16} className="text-zinc-500" /></div>
                <div className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0f0f11] ${friend.status === 'ONLINE' ? 'bg-emerald-500' : 'bg-zinc-500'}`}></div>
              </div>
              <div>
                <p className="text-white font-medium text-sm">{friend.handle}</p>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{friend.winRate}% Win Rate</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Career ROI</p>
                <p className={`font-mono text-sm font-bold ${friend.roi >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{friend.roi > 0 ? '+' : ''}{friend.roi}%</p>
              </div>
              <button className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold uppercase tracking-widest py-2 px-4 rounded transition-colors">Challenge</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// VIEW 5: MATCHMAKING LOBBY
// ==========================================
function MatchmakingView({ onCancel, onDeploy }: { onCancel: () => void, onDeploy: () => void }) {
  const [matchType, setMatchType] = useState('1V1');
  const [fogOfWar, setFogOfWar] = useState('FULL_HIDDEN');
  const [bankroll, setBankroll] = useState(10000);

  return (
    <div className="bg-[#0f0f11] border border-zinc-800 rounded-lg p-8">
      <div className="space-y-8">
        <div>
          <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-3 block">1. Select Deployment Type</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button onClick={() => setMatchType('1V1')} className={`p-4 rounded-lg border text-left transition-colors ${matchType === '1V1' ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}>
              <Swords size={20} className={`mb-2 ${matchType === '1V1' ? 'text-blue-400' : 'text-zinc-500'}`} />
              <p className="text-sm font-bold text-white mb-1">1v1 Grudge Match</p>
              <p className="text-xs text-zinc-500 font-mono">Requires rival acceptance.</p>
            </button>
            <button onClick={() => setMatchType('PRIVATE')} className={`p-4 rounded-lg border text-left transition-colors ${matchType === 'PRIVATE' ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}>
              <Lock size={20} className={`mb-2 ${matchType === 'PRIVATE' ? 'text-emerald-400' : 'text-zinc-500'}`} />
              <p className="text-sm font-bold text-white mb-1">Private Group</p>
              <p className="text-xs text-zinc-500 font-mono">Generate invite code.</p>
            </button>
            <button onClick={() => setMatchType('PUBLIC')} className={`p-4 rounded-lg border text-left transition-colors ${matchType === 'PUBLIC' ? 'bg-zinc-800 border-zinc-600' : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'}`}>
              <Globe size={20} className={`mb-2 ${matchType === 'PUBLIC' ? 'text-orange-400' : 'text-zinc-500'}`} />
              <p className="text-sm font-bold text-white mb-1">Public Arena</p>
              <p className="text-xs text-zinc-500 font-mono">Open enrollment.</p>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-3 block flex items-center gap-2"><SlidersHorizontal size={14}/> Starting Bankroll</label>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
              <p className="text-2xl font-mono font-bold text-emerald-500 mb-4">${bankroll.toLocaleString()}</p>
              <input type="range" min="1000" max="100000" step="1000" value={bankroll} onChange={(e) => setBankroll(Number(e.target.value))} className="w-full accent-emerald-500" />
            </div>
          </div>
          <div>
             <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-3 block flex items-center gap-2"><Clock size={14}/> Duration</label>
             <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-sm text-white font-mono focus:outline-none focus:border-zinc-600">
               <option>Daily Sprint (Closes 4PM EST)</option>
               <option>Weekly Grind (Closes Friday 4PM EST)</option>
               <option>Monthly Marathon</option>
             </select>
          </div>
        </div>
        <div>
          <label className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-3 block flex items-center gap-2"><Activity size={14}/> Visibility Rules</label>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-1 flex">
             <button onClick={() => setFogOfWar('VISIBLE')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded transition-colors ${fogOfWar === 'VISIBLE' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>Fully Visible</button>
             <button onClick={() => setFogOfWar('TICKERS_ONLY')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded transition-colors ${fogOfWar === 'TICKERS_ONLY' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>Tickers Only</button>
             <button onClick={() => setFogOfWar('FULL_HIDDEN')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded transition-colors ${fogOfWar === 'FULL_HIDDEN' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>Fully Hidden</button>
          </div>
        </div>
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-zinc-800/50">
          <button onClick={onCancel} className="text-sm text-zinc-400 font-bold uppercase tracking-widest hover:text-white px-4 py-2">Cancel</button>
          <button onClick={onDeploy} className="bg-white text-black text-sm font-bold uppercase tracking-widest py-3 px-8 rounded-md hover:bg-zinc-200 transition-colors">
            {matchType === '1V1' ? 'Send Challenge' : 'Deploy Arena'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// HELPERS
// ==========================================
function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all text-sm ${active ? 'bg-zinc-800/50 text-white font-medium border border-zinc-700/50' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30'}`}>
      {icon} {label}
    </button>
  );
}

function StatCard({ label, value, isPositive = false, isNeutral = false, subtitle = "" }: { label: string, value: string | number, isPositive?: boolean, isNeutral?: boolean, subtitle?: string }) {
  let valueColor = "text-white";
  if (!isNeutral) valueColor = isPositive ? "text-emerald-500" : "text-red-500";
  return (
    <div className="bg-[#0f0f11] border border-zinc-800 p-6 rounded-lg flex flex-col justify-between">
      <div>
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-4 font-semibold">{label}</p>
        <div className="flex items-end gap-2">
          <p className={`text-3xl font-mono tracking-tight font-bold ${valueColor}`}>{value}</p>
          {!isNeutral && isPositive && <TrendingUp size={20} className="text-emerald-500 mb-1" />}
        </div>
      </div>
      {subtitle && <p className="text-xs text-zinc-500 font-mono mt-2">{subtitle}</p>}
    </div>
  );
}