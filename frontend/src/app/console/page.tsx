"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ArrowUpRight, ArrowDownRight, Tag, Loader2, CheckCircle2, TrendingUp, Info, IndianRupee, ShieldAlert, KeyRound, Smartphone, Settings, Menu, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface Transaction {
  txnId: string;
  userId: string;
  propertyId: string;
  fractionCount: number;
  amount: number;
  escrowStatus: string;
  esignHash: string;
  timestamp: number;
}

interface Property {
  id: string;
  name: string;
  dev: string;
  valuation: number;
  yield: string;
  totalFractionsMinted: number;
  availableFractions: number;
}

interface SipPlan {
  basketId: string;
  name: string;
  amount: number;
  frequency: string;
  status: string;
  nextDate: number;
}

export default function ConsolePage() {
  const [profileType, setProfileType] = useState<"RESIDENT" | "NRI">("RESIDENT");
  const [walletBalance, setWalletBalance] = useState(45000);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [properties, setProperties] = useState<Record<string, Property>>({});
  const [sipsList, setSipsList] = useState<SipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Secondary market states
  const [sellingAsset, setSellingAsset] = useState<string | null>(null);
  const [sellFractions, setSellFractions] = useState<number>(1000);
  const [sellPrice, setSellPrice] = useState<number>(10);
  const [sellStatus, setSellStatus] = useState<"input" | "tpin" | "otp" | "matching" | "settled" | null>(null);

  // Security TPIN states
  const [tpinInput, setTpinInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [tpinError, setTpinError] = useState("");
  const [otpError, setOtpError] = useState("");

  const fetchUserData = async () => {
    try {
      // Fetch user profile to get wallet balance, profile type, and SIPs
      const userRes = await fetch("http://localhost:3001/api/users/user123");
      if (userRes.ok) {
        const userData = await userRes.json();
        setWalletBalance(userData.walletBalance);
        setProfileType(userData.profileType || "RESIDENT");
        setSipsList(userData.sips || []);
      }

      // Fetch all properties to get accurate pricing details
      const propRes = await fetch("http://localhost:3001/api/properties");
      if (propRes.ok) {
        const propData = await propRes.json();
        const propMap: Record<string, Property> = {};
        propData.forEach((p: Property) => {
          propMap[p.id] = p;
        });
        setProperties(propMap);
      }
    } catch (err) {
      console.error("Error connecting to API server, using offline fallbacks:", err);
    }
  };

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      await fetchUserData();
      
      // Load standard baseline transactions
      // To simulate payouts cleanly, we add standard virtual payout histories
      setTransactions([
        {
          txnId: "TXN99881122",
          userId: "user123",
          propertyId: "dlf-camellias",
          fractionCount: 14500,
          amount: 145000,
          escrowStatus: "COMPLETED",
          esignHash: "0x4e8a5b2c7f1a3e9d8c0b",
          timestamp: Date.now() - 10 * 24 * 3600 * 1000
        },
        {
          txnId: "TXN99881123",
          userId: "user123",
          propertyId: "lodha-park",
          fractionCount: 8500,
          amount: 85000,
          escrowStatus: "COMPLETED",
          esignHash: "0x1d2c3e4f5a6b7c8d9e0f",
          timestamp: Date.now() - 8 * 24 * 3600 * 1000
        },
        {
          txnId: "PAYOUT_MOCK_01",
          userId: "user123",
          propertyId: "dlf-camellias",
          fractionCount: 0,
          amount: 2500, // Gross yield
          escrowStatus: "COMPLETED",
          esignHash: "PAYOUT_TDS_10PCT", // Resident payout
          timestamp: Date.now() - 5 * 24 * 3600 * 1000
        },
        {
          txnId: "PAYOUT_MOCK_02",
          userId: "user123",
          propertyId: "lodha-park",
          fractionCount: 0,
          amount: 1200, // Gross yield
          escrowStatus: "COMPLETED",
          esignHash: "PAYOUT_TDS_10PCT",
          timestamp: Date.now() - 2 * 24 * 3600 * 1000
        }
      ]);
      setLoading(false);
    }
    loadData();
  }, []);

  // Compute exact holding assets based on transactions
  const computedHoldings: Record<string, { qty: number; invested: number; ltp: number; name: string; dev: string }> = {};
  
  transactions.forEach((txn) => {
    if (txn.escrowStatus === "COMPLETED" && txn.fractionCount !== 0) {
      if (!computedHoldings[txn.propertyId]) {
        const prop = properties[txn.propertyId];
        computedHoldings[txn.propertyId] = {
          qty: 0,
          invested: 0,
          ltp: prop ? (prop.valuation / prop.totalFractionsMinted) : (txn.propertyId === "dlf-camellias" ? 11.20 : 8.60),
          name: prop ? prop.name : (txn.propertyId === "dlf-camellias" ? "DLF The Camellias" : "Lodha The Park"),
          dev: prop ? prop.dev : (txn.propertyId === "dlf-camellias" ? "DLF" : "Lodha Group")
        };
      }
      computedHoldings[txn.propertyId].qty += txn.fractionCount;
      computedHoldings[txn.propertyId].invested += txn.amount;
    }
  });

  const holdingsList = Object.entries(computedHoldings).map(([id, h]) => {
    const avgPrice = h.qty > 0 ? h.invested / h.qty : 0;
    const currentVal = h.qty * h.ltp;
    const pnl = currentVal - h.invested;
    const pnlPct = h.invested > 0 ? (pnl / h.invested) * 100 : 0;
    return {
      id,
      asset: h.name,
      dev: h.dev,
      qty: h.qty,
      avg: avgPrice,
      ltp: h.ltp,
      invested: h.invested,
      currentVal,
      pnl,
      pnlPct
    };
  }).filter(h => h.qty > 0);

  const totalInvested = holdingsList.reduce((acc, h) => acc + h.invested, 0);
  const currentValue = holdingsList.reduce((acc, h) => acc + h.currentVal, 0);
  const totalPnl = currentValue - totalInvested;
  const totalPnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;

  // Toggle TDS profile type
  const toggleProfileType = async () => {
    const nextType = profileType === "RESIDENT" ? "NRI" : "RESIDENT";
    setProfileType(nextType);

    try {
      const res = await fetch("http://localhost:3001/api/users/user123/profile-type", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileType: nextType })
      });
      if (res.ok) {
        await fetchUserData();
      }
    } catch (err) {
      console.error("TDS toggle error:", err);
    }
  };

  // Compute TDS rate based on profile selection: 10% standard for Resident, 20% for NRI
  const tdsRate = profileType === "RESIDENT" ? 0.10 : 0.20;

  // Filter payouts and apply dynamic tax calculations on the fly!
  const payoutHistory = transactions.filter(t => t.esignHash.startsWith("PAYOUT_TDS_"));

  // Secondary market resale triggering CDSL TPIN sequence
  const triggerSellRequest = (id: string) => {
    setSellingAsset(id);
    setSellStatus("input");
    const holding = computedHoldings[id];
    setSellFractions(holding ? Math.min(holding.qty, 1000) : 1000);
    setSellPrice(holding ? Math.round(holding.ltp) : 10);
    setTpinInput("");
    setOtpInput("");
    setTpinError("");
    setOtpError("");
  };

  const handleTpinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTpinError("");
    
    // Simulate real CDSL TPIN verification (valid pin is "123456")
    if (tpinInput === "123456") {
      setSellStatus("otp");
    } else {
      setTpinError("Invalid CDSL TPIN. Please enter 123456 or request OTP fallback.");
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");

    // Simulate CDSL transaction OTP verification (valid OTP is "654321")
    if (otpInput === "654321") {
      executeTradeXListing();
    } else {
      setOtpError("Invalid Transaction OTP. Please enter 654321.");
    }
  };

  const executeTradeXListing = async () => {
    if (!sellingAsset) return;
    setSellStatus("matching");

    try {
      const sellRes = await fetch("http://localhost:3001/api/secondary/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user123",
          propertyId: sellingAsset,
          fractions: sellFractions,
          pricePerFraction: sellPrice
        })
      });

      const sellData = await sellRes.json();
      
      if (!sellRes.ok) {
        alert(sellData.error || "Failed to submit sell order.");
        setSellStatus("input");
        return;
      }

      const offerId = sellData.offer.offerId;

      // Simulate buyer match T+2 settlement instantly after 2 seconds
      setTimeout(async () => {
        const matchRes = await fetch(`http://localhost:3001/api/secondary/match/${offerId}`, {
          method: "POST"
        });

        if (matchRes.ok) {
          setSellStatus("settled");
          await fetchUserData();
          // Update transaction log locally to debit sold fractions
          setTransactions(prev => [
            ...prev,
            {
              txnId: "TXN_XFER_" + Math.random().toString(36).substring(2, 9).toUpperCase(),
              userId: "user123",
              propertyId: sellingAsset,
              fractionCount: -sellFractions,
              amount: -(sellFractions * sellPrice),
              escrowStatus: "COMPLETED",
              esignHash: "TRADEX_RESALE",
              timestamp: Date.now()
            }
          ]);
          
          setTimeout(() => {
            setSellingAsset(null);
            setSellStatus(null);
          }, 2000);
        }
      }, 2000);

    } catch (err) {
      console.error("Secondary market match failed:", err);
      setSellStatus("input");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans flex flex-col pb-16">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-15 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/discovery" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#3b82f6] rounded-lg flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                Velora<span className="text-blue-500 font-semibold"> Console</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-6 items-center text-sm font-bold">
            {/* Regulatory TDS Toggle Segment */}
            <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200">
              <span className="text-[10px] font-bold text-gray-400 px-2 uppercase tracking-wider">TDS CLASSIFICATION</span>
              <button 
                onClick={toggleProfileType}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1 cursor-pointer ${profileType === "RESIDENT" ? "bg-white text-gray-900 shadow-sm" : "bg-blue-600 text-white"}`}
              >
                {profileType === "RESIDENT" ? "🇮🇳 Resident (10% TDS)" : "🌍 NRI Profile (20% TDS)"}
              </button>
            </div>

            <span className="text-gray-500">
              Wallet: <span className="text-gray-900 font-extrabold">₹{walletBalance.toLocaleString()}</span>
            </span>
            <Link href="/discovery" className="text-gray-600 hover:text-[#00d09c] transition-colors">Discovery</Link>
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100 shadow-sm">
              AG
            </div>
          </div>

          {/* Mobile Hamburg & Toggle Button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Dynamic minimal TDS profile toggle on mobile without label wrapper */}
            <button 
              onClick={toggleProfileType}
              className={`px-2 py-1.5 rounded-xl text-[10px] font-black transition-all border ${profileType === "RESIDENT" ? "bg-gray-50 border-gray-200 text-gray-900" : "bg-blue-600 border-blue-700 text-white"}`}
            >
              {profileType === "RESIDENT" ? "🇮🇳 RESIDENT (10%)" : "🌍 NRI (20%)"}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 outline-none transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white mt-4 rounded-2xl border border-gray-100 shadow-inner px-2 py-4 space-y-4"
            >
              <div className="flex flex-col gap-3 font-bold text-sm">
                <div className="px-4 py-2 border-b border-gray-100 flex justify-between items-center text-gray-500">
                  <span>Wallet Balance:</span>
                  <span className="text-gray-900 font-black text-md">₹{walletBalance.toLocaleString()}</span>
                </div>
                <Link 
                  href="/discovery" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 hover:bg-[#e6fbf4]/20 hover:text-[#00d09c] rounded-xl transition-all"
                >
                  Discovery Baskets
                </Link>
                <div className="px-4 py-2 flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="text-xs text-gray-400 font-extrabold uppercase">Account Profile</span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100 shadow-sm text-xs">
                    AG
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full space-y-8">
        
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-500 mb-3" />
            <p className="text-sm font-bold text-gray-400">Loading your deeded holdings console...</p>
          </div>
        ) : (
          <>
            {/* Zerodha Console Capital Assets Overview */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-bold flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-blue-500" /> Deeded Net Asset Value
                  </p>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight flex items-center">
                    <IndianRupee className="w-10 h-10 text-gray-400" />
                    {currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </h1>
                </div>
                
                <div className="flex flex-wrap gap-8 md:gap-12">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Total Principal Invested</p>
                    <p className="text-xl font-extrabold text-gray-700 flex items-center">
                      <IndianRupee className="w-4 h-4 text-gray-400" />
                      {totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Unrealized Capital Gains (P&L)</p>
                    <div className={`flex items-center text-xl font-extrabold ${totalPnl >= 0 ? 'text-[#00d09c]' : 'text-red-500'}`}>
                      {totalPnl >= 0 ? <ArrowUpRight className="w-5 h-5 mr-1" /> : <ArrowDownRight className="w-5 h-5 mr-1" />}
                      <IndianRupee className="w-4 h-4" />
                      {Math.abs(totalPnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      <span className="text-xs ml-2 bg-current/10 px-2 py-0.5 rounded-md">({totalPnlPct.toFixed(2)}%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Holdings Table */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-3"
            >
              <h2 className="text-xs text-gray-400 uppercase tracking-widest font-extrabold ml-1">My Active fractional Deed Holdings</h2>
              
              {holdingsList.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center space-y-4">
                  <Briefcase className="w-12 h-12 text-gray-300 mx-auto" />
                  <p className="text-sm font-bold text-gray-500">You do not own any fractional real estate shares yet.</p>
                  <Link href="/discovery">
                    <Button className="bg-[#00d09c] hover:bg-[#00b386] text-white font-bold rounded-xl mt-2">
                      Go to Property Discovery
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
                  <Table>
                    <TableHeader className="bg-gray-50/55 border-b border-gray-100">
                      <TableRow className="hover:bg-gray-50">
                        <TableHead className="text-gray-400 font-bold py-4 pl-6">Asset Property</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">Shares (Sq In)</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">Avg Price</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">Last Price (LTP)</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">P&L (Gross)</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right pr-6">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {holdingsList.map((h) => (
                        <TableRow key={h.id} className="border-b border-gray-50 hover:bg-gray-50/20 transition-colors">
                          <TableCell className="font-extrabold text-gray-900 py-4 pl-6">
                            {h.asset}
                            <span className="block text-[10px] font-bold text-gray-400 mt-1 uppercase">{h.dev}</span>
                          </TableCell>
                          <TableCell className="text-right text-gray-700 font-extrabold">{h.qty.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-gray-700 font-bold">₹{h.avg.toFixed(2)}</TableCell>
                          <TableCell className="text-right font-extrabold text-gray-900">₹{h.ltp.toFixed(2)}</TableCell>
                          <TableCell className={`text-right font-extrabold ${h.pnl >= 0 ? 'text-[#00d09c]' : 'text-red-500'}`}>
                            {h.pnl >= 0 ? '+' : '-'}₹{Math.abs(h.pnl).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                            <span className="block text-[10px] font-bold mt-1">{h.pnlPct > 0 ? '+' : ''}{h.pnlPct.toFixed(2)}%</span>
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="border-gray-200 text-gray-600 hover:border-red-500 hover:text-red-500 hover:bg-red-50 font-bold rounded-xl"
                              onClick={() => triggerSellRequest(h.id)}
                            >
                              Sell Secondary
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </motion.div>

            {/* Dynamic CDSL e-Sign and TPIN security popups */}
            <AnimatePresence>
              {sellingAsset && sellStatus && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
                >
                  <motion.div 
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.95 }}
                    className="bg-white rounded-[2rem] p-6 max-w-sm w-full space-y-6 border border-gray-100 shadow-2xl text-left"
                  >
                    <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-1.5">
                        <KeyRound className="w-5 h-5 text-blue-600 animate-pulse" />
                        <h3 className="text-lg font-extrabold text-gray-900">CDSL Security Verification</h3>
                      </div>
                      <button onClick={() => setSellingAsset(null)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
                    </div>

                    {sellStatus === "input" && (
                      <div className="space-y-4">
                        <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                          Enter target exit volume. TradeX order books clear fractions automatically.
                        </p>
                        
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Number of fractions to sell (Sq In)</label>
                          <Input 
                            type="number" 
                            value={sellFractions} 
                            onChange={(e) => setSellFractions(Number(e.target.value))}
                            className="h-11 rounded-xl text-md font-bold"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Price per Fraction (INR)</label>
                          <Input 
                            type="number" 
                            value={sellPrice} 
                            onChange={(e) => setSellPrice(Number(e.target.value))}
                            className="h-11 rounded-xl text-md font-bold animate-pulse focus:animate-none border-blue-200"
                          />
                        </div>

                        <Button 
                          onClick={() => setSellStatus("tpin")}
                          className="w-full h-12 bg-red-500 hover:bg-red-600 text-white font-extrabold rounded-xl mt-2 shadow-md"
                        >
                          Verify with CDSL TPIN
                        </Button>
                      </div>
                    )}

                    {sellStatus === "tpin" && (
                      <form onSubmit={handleTpinSubmit} className="space-y-4">
                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-start gap-2.5">
                          <ShieldAlert className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                            Enter your <span className="font-extrabold text-blue-700">6-digit CDSL TPIN</span> to authorize the debit of fractional shares from your digital demat registry.
                            <br />
                            <span className="text-[9px] text-gray-400">(Default mock TPIN is <span className="font-extrabold text-gray-600">123456</span>)</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Enter 6-Digit CDSL TPIN</label>
                          <Input 
                            type="password" 
                            required
                            maxLength={6}
                            value={tpinInput} 
                            onChange={(e) => setTpinInput(e.target.value.replace(/\D/g, ""))}
                            placeholder="••••••"
                            className="h-12 rounded-xl text-center text-xl font-bold tracking-widest border-gray-300 focus-visible:ring-blue-500"
                          />
                          {tpinError && <p className="text-red-500 text-[10px] font-bold mt-1">{tpinError}</p>}
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setTpinInput("123456")}
                            className="flex-1 py-2 text-[10px] font-bold bg-gray-50 hover:bg-gray-100 rounded-lg text-gray-500 border border-gray-200"
                          >
                            Fill Default (123456)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTpinInput("123456");
                              setSellStatus("otp");
                            }}
                            className="flex-1 py-2 text-[10px] font-bold text-blue-600 hover:underline"
                          >
                            Forgot TPIN / SMS OTP
                          </button>
                        </div>

                        <Button 
                          type="submit"
                          disabled={tpinInput.length < 6}
                          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl"
                        >
                          Verify TPIN
                        </Button>
                      </form>
                    )}

                    {sellStatus === "otp" && (
                      <form onSubmit={handleOtpSubmit} className="space-y-4">
                        <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100 flex items-start gap-2.5">
                          <Smartphone className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                          <div className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                            TPIN verified. A one-time verification password has been dispatched to your mobile. Enter the <span className="font-extrabold text-orange-700">6-digit OTP</span>.
                            <br />
                            <span className="text-[9px] text-gray-400">(Default mock OTP is <span className="font-extrabold text-gray-600">654321</span>)</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Demat Transaction OTP</label>
                          <Input 
                            type="text" 
                            required
                            maxLength={6}
                            value={otpInput} 
                            onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                            placeholder="••••••"
                            className="h-12 rounded-xl text-center text-xl font-bold tracking-widest border-gray-300 focus-visible:ring-orange-500"
                          />
                          {otpError && <p className="text-red-500 text-[10px] font-bold mt-1">{otpError}</p>}
                        </div>

                        <button
                          type="button"
                          onClick={() => setOtpInput("654321")}
                          className="w-full py-2 text-[10px] font-bold bg-gray-50 hover:bg-gray-100 rounded-lg text-gray-500 border border-gray-200"
                        >
                          Fill Default (654321)
                        </button>

                        <Button 
                          type="submit"
                          disabled={otpInput.length < 6}
                          className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl"
                        >
                          Authorize & Sell Secondary
                        </Button>
                      </form>
                    )}

                    {sellStatus === "matching" && (
                      <div className="py-8 flex flex-col items-center justify-center space-y-3">
                        <Loader2 className="w-10 h-10 animate-spin text-red-500" />
                        <h4 className="font-extrabold text-gray-800 text-lg">Matching TradeX Order Book...</h4>
                        <p className="text-xs text-gray-400 text-center font-medium">Auto-pairing with incoming buyer Escrows (T+2 Settlement).</p>
                      </div>
                    )}

                    {sellStatus === "settled" && (
                      <div className="py-8 flex flex-col items-center justify-center space-y-3 text-center">
                        <CheckCircle2 className="w-12 h-12 text-[#00d09c]" />
                        <h4 className="font-extrabold text-gray-900 text-lg">Order Successfully Settled!</h4>
                        <p className="text-xs text-gray-500 font-semibold max-w-[240px]">
                          Fractions paired. Funds (₹{(sellFractions * sellPrice).toLocaleString()}) credited to your wallet balance instantly.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Short Term / Long Term Tax estimations panel */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 space-y-6">
                <div>
                  <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-orange-500" /> Capital Gains Tax Estimation
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 font-semibold">Breakdown of holdings status based on 24-month threshold for Indian real estate assets.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-orange-700">Short-Term (STCG)</span>
                      <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-none font-bold text-[9px]">&lt; 24 Months</Badge>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">STCG Assets Valuation</span>
                      <span className="text-lg font-extrabold text-gray-900">₹{currentValue.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">Estimated slab rate Tax (30%)</span>
                      <span className="text-sm font-extrabold text-orange-600">₹{(totalPnl > 0 ? totalPnl * 0.30 : 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-blue-700">Long-Term (LTCG)</span>
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none font-bold text-[9px]">&ge; 24 Months</Badge>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">LTCG Assets Valuation</span>
                      <span className="text-lg font-extrabold text-gray-900">₹0.00</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block uppercase">Estimated Tax (20% Indexation)</span>
                      <span className="text-sm font-extrabold text-blue-600">₹0.00</span>
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-gray-400 leading-relaxed font-semibold bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <Info className="w-3.5 h-3.5 inline mr-1 text-gray-500" />
                  Tax estimates are provisional. Under Section 112, fractional real estate SPV structures qualify for slab-based short-term capital gains treatments. Double check with your financial auditor.
                </div>
              </div>

              {/* Monthly Yield Rental Distribution Ledger */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 space-y-4">
                <h3 className="text-lg font-bold text-gray-900">Rental Distributions Payouts</h3>
                <p className="text-xs text-gray-400 font-semibold">Proportional monthly yield distributions directly credited to bank accounts, dynamically recalculating TDS.</p>

                {payoutHistory.length === 0 ? (
                  <div className="py-12 border border-dashed border-gray-100 rounded-2xl text-center text-xs font-bold text-gray-400">
                    No rental distribution payouts recorded for this epoch.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {payoutHistory.map((p) => {
                      // Apply dynamic TDS rate based on profile selection!
                      const grossYield = p.amount;
                      const calculatedTds = grossYield * tdsRate;
                      const netYield = grossYield - calculatedTds;

                      return (
                        <div key={p.txnId} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs font-bold">
                          <div>
                            <div className="text-gray-800 uppercase">{p.propertyId.replace("-", " ")} Yield</div>
                            <div className="text-[9px] text-gray-400 mt-1 font-semibold">
                              Gross: ₹{grossYield.toLocaleString()} | TDS ({(tdsRate * 100)}%): -₹{calculatedTds.toLocaleString()}
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-[#00d09c]">+₹{netYield.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                            <span className="block text-[9px] text-gray-400 mt-1 font-semibold">{new Date(p.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Systematic SIPs Schedule Tracker Panel */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              <h2 className="text-xs text-gray-400 uppercase tracking-widest font-extrabold ml-1">My Active Systematic Investment Plans (SIP)</h2>
              
              {sipsList.length === 0 ? (
                <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center text-xs font-bold text-gray-400">
                  No systematic monthly investment schedules configured. Open Discovery Baskets to initiate a SIP.
                </div>
              ) : (
                <div className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
                  <Table>
                    <TableHeader className="bg-gray-50/55 border-b border-gray-100">
                      <TableRow className="hover:bg-gray-50">
                        <TableHead className="text-gray-400 font-bold py-3 pl-6">Thematic Property Basket</TableHead>
                        <TableHead className="text-gray-400 font-bold">Billing Frequency</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">SIP Amount</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right">Next Debit Date</TableHead>
                        <TableHead className="text-gray-400 font-bold text-right pr-6">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sipsList.map((sip, idx) => (
                        <TableRow key={idx} className="border-b border-gray-50 hover:bg-gray-50/10">
                          <TableCell className="font-extrabold text-gray-800 py-3 pl-6">{sip.name}</TableCell>
                          <TableCell className="text-gray-500 font-bold text-xs capitalize">{sip.frequency}</TableCell>
                          <TableCell className="text-right text-[#00d09c] font-extrabold">₹{sip.amount.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-gray-700 font-semibold">{new Date(sip.nextDate).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right pr-6">
                            <span className="text-[10px] font-extrabold text-[#00b386] bg-[#e6fbf4] px-2 py-0.5 rounded-md uppercase tracking-wider">Active</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </motion.div>
          </>
        )}

      </main>
      {/* Floating Demo Switcher Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link 
          href="/admin" 
          onClick={() => {
            localStorage.setItem("velora_admin_session", "active");
          }}
          className="flex items-center gap-2 bg-slate-900 text-white font-extrabold text-xs uppercase tracking-widest px-4 py-3 rounded-full hover:bg-blue-600 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-slate-800 cursor-pointer"
        >
          <Settings className="w-4 h-4 text-blue-400 animate-spin-slow" />
          <span>View Admin Ledger →</span>
        </Link>
      </div>
    </div>
  );
}
