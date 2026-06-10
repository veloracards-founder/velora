"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Building2, Landmark, Coins, FileText, CheckCircle2, UserCheck, PlusCircle, ArrowUpRight, TrendingUp, Search, Activity, UserPlus, AlertCircle, RefreshCw, XCircle, Settings, LogOut, Menu, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface Property {
  id: string;
  name: string;
  dev: string;
  valuation: number;
  yield: string;
  appreciation: string;
  reraNumber: string;
  spvName: string;
  totalFractionsMinted: number;
  availableFractions: number;
}

interface AuditLog {
  timestamp: number;
  userId: string;
  event: string;
  details: string;
  device: string;
}

interface EscrowItem {
  txnId: string;
  userId: string;
  propertyName: string;
  amount: number;
  status: string;
  timestamp: number;
}

export default function AdminPage() {
  const router = useRouter();
  const [sessionChecked, setSessionChecked] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [properties, setProperties] = useState<Property[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [escrowItems, setEscrowItems] = useState<EscrowItem[]>([]);
  
  // Analytics stats
  const [analytics, setAnalytics] = useState({
    activeLogins: 1,
    totalUsers: 1,
    totalKycWhitelisted: 1,
    totalDeposits: 230000,
    pendingEscrows: 1
  });

  const [loading, setLoading] = useState(true);

  // Security Session Check Hook
  useEffect(() => {
    const session = localStorage.getItem("velora_admin_session");
    if (session !== "active") {
      router.push("/admin/login");
    } else {
      setSessionChecked(true);
    }
  }, [router]);

  // New property onboarding states
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [dev, setDev] = useState("DLF Limited");
  const [valuation, setValuation] = useState<number>(20000000);
  const [yieldRate, setYieldRate] = useState("8.5%");
  const [reraId, setReraId] = useState("");
  const [spvName, setSpvName] = useState("");
  const [about, setAbout] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  // On-the-Fly Index update states
  const [targetUpdateId, setTargetUpdateId] = useState("dlf-camellias");
  const [newValuation, setNewValuation] = useState<number>(1200000000);
  const [newYield, setNewYield] = useState("7.5%");
  const [newAppreciation, setNewAppreciation] = useState("13.0%");
  const [priceSuccess, setPriceSuccess] = useState(false);

  // Payout states
  const [payoutPropId, setPayoutPropId] = useState("dlf-camellias");
  const [payoutAmount, setPayoutAmount] = useState<number>(100000);
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  // Audit filter state
  const [logSearchQuery, setLogSearchQuery] = useState("");

  const loadData = async () => {
    try {
      // 1. Fetch properties
      const propRes = await fetch("http://localhost:3001/api/properties");
      if (propRes.ok) {
        const data = await propRes.json();
        setProperties(data);
      }

      // 2. Fetch escrow approval queue
      const escRes = await fetch("http://localhost:3001/api/admin/escrows");
      if (escRes.ok) {
        const escData = await escRes.json();
        setEscrowItems(escData);
      }

      // 3. Fetch analytics board
      const analyticsRes = await fetch("http://localhost:3001/api/admin/analytics");
      if (analyticsRes.ok) {
        const analyticsData = await analyticsRes.json();
        setAnalytics(analyticsData);
      }

      // 4. Fetch audit trails
      const logsRes = await fetch(`http://localhost:3001/api/admin/audit-logs?query=${logSearchQuery}`);
      if (logsRes.ok) {
        const logsData = await logsRes.json();
        setAuditLogs(logsData);
      }
    } catch (err) {
      console.error("Error loading Back-Office data, using seeds:", err);
      // Fallbacks
      setProperties([
        {
          id: "dlf-camellias",
          name: "DLF The Camellias",
          dev: "DLF Limited",
          valuation: 1200000000,
          yield: "7.2%",
          appreciation: "12.5%",
          reraNumber: "HARERA/GGM/2018/14",
          spvName: "Camellias Trust SPV Pvt Ltd",
          totalFractionsMinted: 120000,
          availableFractions: 85000
        }
      ]);
    }
  };

  useEffect(() => {
    async function load() {
      setLoading(true);
      await loadData();
      setLoading(false);
    }
    load();
  }, [logSearchQuery]);

  const handleOnboardProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSuccess(false);

    try {
      const res = await fetch("http://localhost:3001/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          location,
          dev,
          valuation,
          yield: yieldRate,
          reraNumber: reraId,
          spvName,
          about
        })
      });

      if (res.ok) {
        setFormSuccess(true);
        await loadData();
        setName("");
        setLocation("");
        setReraId("");
        setSpvName("");
        setAbout("");
        setTimeout(() => setFormSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to onboard property.");
    }
  };

  // On-the-Fly Revaluation engine trigger
  const handleIndexUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPriceSuccess(false);

    try {
      const res = await fetch("http://localhost:3001/api/admin/properties/update-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: targetUpdateId,
          valuation: newValuation,
          yieldRate: newYield,
          appreciation: newAppreciation
        })
      });

      if (res.ok) {
        setPriceSuccess(true);
        await loadData();
        setTimeout(() => setPriceSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
      alert("Index revaluation update failed.");
    }
  };

  const handleDistributeYield = async (e: React.FormEvent) => {
    e.preventDefault();
    setPayoutSuccess(false);

    try {
      const res = await fetch("http://localhost:3001/api/admin/payout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: payoutPropId,
          totalPayout: payoutAmount
        })
      });

      if (res.ok) {
        setPayoutSuccess(true);
        await loadData();
        setTimeout(() => setPayoutSuccess(false), 3500);
      }
    } catch (err) {
      console.error(err);
      alert("Error executing payout.");
    }
  };

  // Reconcile and approve pending subscription escrows dynamically
  const clearEscrowQueue = async (txnId: string, status: "APPROVED" | "REJECTED") => {
    try {
      const res = await fetch("http://localhost:3001/api/admin/escrow/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ txnId, status })
      });

      if (res.ok) {
        await loadData();
      }
    } catch (err) {
      console.error("Escrow clearance error:", err);
    }
  };

  if (!sessionChecked) {
    return (
      <div className="min-h-screen bg-[#0b0f19] flex flex-col items-center justify-center text-slate-100 font-sans relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]" />
        <div className="text-center space-y-4 relative z-10">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto" />
          <h3 className="text-xl font-bold tracking-tight text-white">Validating Operator Credentials...</h3>
          <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">Access to Administrative ERP Shield is Restricted</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans pb-20">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-15 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/discovery" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                Velora<span className="text-blue-600 font-semibold"> Admin</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-6 items-center text-sm font-bold">
            <Link href="/discovery" className="text-gray-600 hover:text-blue-500 transition-colors">Client Discovery</Link>
            <Link href="/console" className="text-gray-600 hover:text-blue-500 transition-colors">Console Portfolio</Link>
            <div className="px-3 py-1 text-xs font-extrabold bg-blue-50 text-blue-600 rounded-full border border-blue-100 flex items-center gap-1">
              <Settings className="w-3.5 h-3.5" /> Operator Mode
            </div>
            <button 
              onClick={() => {
                localStorage.removeItem("velora_admin_session");
                router.push("/admin/login");
              }}
              className="flex items-center gap-1 text-red-500 hover:text-red-600 transition-colors cursor-pointer text-xs font-black uppercase tracking-wider bg-red-50 border border-red-100 px-3 py-1.5 rounded-full"
            >
              <LogOut className="w-3.5 h-3.5" /> Log Out
            </button>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 outline-none transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white mt-4 rounded-2xl border border-gray-100 shadow-inner px-2 py-4 space-y-4"
            >
              <div className="flex flex-col gap-3 font-bold text-sm">
                <Link 
                  href="/discovery" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Client Discovery
                </Link>
                <Link 
                  href="/console" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Console Portfolio
                </Link>
                <div className="px-4 py-2 text-xs font-extrabold bg-blue-50 text-blue-600 rounded-xl border border-blue-100 flex items-center gap-1 w-fit mx-4">
                  <Settings className="w-3.5 h-3.5" /> Operator Mode Active
                </div>
                <div className="border-t border-gray-100 pt-2 px-4">
                  <button 
                    onClick={() => {
                      localStorage.removeItem("velora_admin_session");
                      router.push("/admin/login");
                    }}
                    className="w-full flex items-center justify-center gap-1.5 text-red-500 hover:text-red-600 transition-colors cursor-pointer text-xs font-black uppercase tracking-wider bg-red-50 hover:bg-red-100 border border-red-100 py-3 rounded-xl"
                  >
                    <LogOut className="w-4 h-4" /> Log Out Operator Session
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 mt-10 space-y-10">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Back-Office Hub</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">Admin ERP System Dashboard</h2>
            <p className="text-gray-500 mt-1 text-md font-medium">Verify whitelists, reconcile ICICI escrows, update property indices, and disburse rents.</p>
          </div>
          <button 
            onClick={loadData}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 rounded-xl transition-all shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reload Ledger Data
          </button>
        </div>

        {/* Live User Analytics Board Tickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Active Tickers</span>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-blue-600">{analytics.activeLogins}</span>
              <Activity className="w-5 h-5 text-blue-500 bg-blue-50 p-1 rounded-lg" />
            </div>
            <span className="text-[10px] font-bold text-gray-500 block">Live concurrent logins</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Total Registered</span>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-gray-900">{analytics.totalUsers}</span>
              <UserPlus className="w-5 h-5 text-gray-500 bg-gray-50 p-1 rounded-lg" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 block">Demat user profiles</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">KYC Whitelisted</span>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-emerald-600">{analytics.totalKycWhitelisted}</span>
              <UserCheck className="w-5 h-5 text-emerald-500 bg-emerald-50 p-1 rounded-lg" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 block">DigiLocker verified accounts</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Escrow Assets Pool</span>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-[#00d09c]">₹{analytics.totalDeposits.toLocaleString()}</span>
              <Coins className="w-5 h-5 text-[#00d09c] bg-[#e6fbf4] p-1 rounded-lg" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 block">Consolidated Trust Deposits</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm col-span-1 sm:col-span-2 lg:col-span-1 space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Pending Clearances</span>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-extrabold text-orange-500">{analytics.pendingEscrows}</span>
              <AlertCircle className="w-5 h-5 text-orange-500 bg-orange-50 p-1 rounded-lg" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 block">Awaiting bank approvals</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Onboard Inventory & On-the-Fly Update Engine */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* On-the-Fly Index Revaluation Engine */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">On-the-Fly Valuation & Yield Engine</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                Administrative revaluation console. Editing properties dynamically updates token mint valuations and prices across all client pages instantly.
              </p>

              <form onSubmit={handleIndexUpdate} className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Property SPV</label>
                  <select 
                    value={targetUpdateId} 
                    onChange={(e) => {
                      setTargetUpdateId(e.target.value);
                      const prop = properties.find(p => p.id === e.target.value);
                      if (prop) {
                        setNewValuation(prop.valuation);
                        setNewYield(prop.yield);
                        setNewAppreciation(prop.appreciation);
                      }
                    }}
                    className="w-full h-11 border border-gray-200 bg-white rounded-xl text-xs font-bold text-gray-900 px-3 outline-none"
                  >
                    {properties.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">New Valuation (INR)</label>
                  <Input 
                    type="number" required value={newValuation} onChange={(e) => setNewValuation(Number(e.target.value))}
                    className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Target Yield (%)</label>
                  <Input 
                    type="text" required value={newYield} onChange={(e) => setNewYield(e.target.value)}
                    className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1 flex items-end">
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-md"
                  >
                    Revalue Asset Index
                  </Button>
                </div>
              </form>

              {priceSuccess && (
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#e6fbf4] text-[#00d09c] border border-[#00d09c]/20 p-4 rounded-xl flex items-center gap-2 font-bold text-xs">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> Fractional index price successfully revalued to ₹{Math.round(newValuation / 120000).toLocaleString()}/token and pushed to investor charts.
                </motion.div>
              )}
            </div>

            {/* Developer Inventory Intake Wizard */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 space-y-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-500" /> Onboard Premium Residential Inventory
              </h3>

              <form onSubmit={handleOnboardProperty} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property / Society Name</label>
                  <Input 
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Max Estate 128" className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Builder Developer</label>
                  <select 
                    value={dev} onChange={(e) => setDev(e.target.value)}
                    className="w-full h-11 border border-gray-200 bg-white rounded-xl text-sm font-bold text-gray-900 px-3 outline-none"
                  >
                    <option value="DLF Limited">DLF Limited</option>
                    <option value="Lodha Group">Lodha Group</option>
                    <option value="Godrej Properties">Godrej Properties</option>
                    <option value="Max Estate">Max Estate</option>
                    <option value="Prestige Group">Prestige Group</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Physical Asset Valuation (INR)</label>
                  <Input 
                    type="number" required value={valuation} onChange={(e) => setValuation(Number(e.target.value))}
                    className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Target Rental Yield (%)</label>
                  <Input 
                    type="text" required value={yieldRate} onChange={(e) => setYieldRate(e.target.value)}
                    placeholder="e.g. 8.2%" className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">RERA Registration ID</label>
                  <Input 
                    type="text" required value={reraId} onChange={(e) => setReraId(e.target.value)}
                    placeholder="e.g. UPRERAPRJ12345" className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Incorporated SPV Entity Name</label>
                  <Input 
                    type="text" required value={spvName} onChange={(e) => setSpvName(e.target.value)}
                    placeholder="e.g. Max Sector 128 SPV Pvt Ltd" className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property Description & Society Features</label>
                  <textarea 
                    value={about} onChange={(e) => setAbout(e.target.value)}
                    placeholder="Write details about physical dimensions, floor plans and location advantages..."
                    className="w-full min-h-[80px] p-3 text-sm font-medium border border-gray-200 rounded-xl outline-none focus:border-blue-500 text-gray-900"
                  />
                </div>

                {/* Fractional Unitization Engine Preview */}
                <div className="md:col-span-2 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" /> Fractional Unitization Calculation
                    </span>
                    <p className="text-xs text-gray-500 font-semibold">
                      1 Token = 1 Square Inch. Mint value fixed at <span className="font-bold text-gray-800">₹10 INR / token</span>.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total fractions to mint:</span>
                    <span className="text-2xl font-extrabold text-blue-600">{(valuation / 10).toLocaleString()} Tokens</span>
                  </div>
                </div>

                <div className="md:col-span-2 flex items-center justify-between mt-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Uploaded Legal Dossiers</span>
                    <div className="flex gap-2">
                      <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md flex items-center gap-0.5 border border-gray-200">
                        <FileText className="w-3 h-3 text-gray-400" /> Title_Deed_Max128.pdf
                      </span>
                      <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md flex items-center gap-0.5 border border-gray-200">
                        <FileText className="w-3 h-3 text-gray-400" /> Trust_Deed_Max128.pdf
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-8 shadow-md transition-all self-end"
                  >
                    Mint & Unitize RWA
                  </Button>
                </div>
              </form>

              {formSuccess && (
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#e6fbf4] text-[#00d09c] border border-[#00d09c]/20 p-4 rounded-xl flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" /> Property onboarded & { (valuation / 10).toLocaleString() } square-inch tokens unitized on the compliance vault registry!
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: Escrow Clearances & Payout Portal */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Unified ICICI Escrow Reconciliations Board */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] space-y-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-1.5">
                <Landmark className="w-5 h-5 text-blue-500" /> ICICI Escrow Reconciliations
              </h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                Approve, reject, or refund incoming subscription transactions locked in the virtual trust accounts.
              </p>

              {escrowItems.length === 0 ? (
                <div className="py-12 border border-dashed border-gray-150 rounded-2xl text-center text-xs font-bold text-gray-400">
                  No pending trust deposits in queue.
                </div>
              ) : (
                <div className="space-y-4 pt-2 max-h-[300px] overflow-y-auto pr-1">
                  {escrowItems.map((item) => (
                    <div key={item.txnId} className="p-4 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-bold space-y-3 shadow-inner">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-gray-800 uppercase font-extrabold">{item.propertyName}</div>
                          <span className="text-[10px] text-gray-400 font-mono block mt-0.5">User: {item.userId} | {item.txnId}</span>
                        </div>
                        <Badge className="bg-orange-50 text-orange-600 border-none font-bold text-[9px] hover:bg-orange-50">Pending Reconcil</Badge>
                      </div>

                      <div className="flex justify-between items-end border-t border-gray-200/50 pt-2 font-mono text-[10px] text-gray-400">
                        <span>Deposited Amount:</span>
                        <span className="text-[#00d09c] text-sm font-extrabold">₹{item.amount.toLocaleString()}</span>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          onClick={() => clearEscrowQueue(item.txnId, "REJECTED")}
                          variant="ghost" 
                          size="sm"
                          className="flex-1 h-9 border border-red-100 hover:bg-red-50 text-red-500 rounded-xl font-bold text-xs"
                        >
                          <XCircle className="w-3.5 h-3.5 mr-1" /> Refund/Reject
                        </Button>
                        <Button 
                          onClick={() => clearEscrowQueue(item.txnId, "APPROVED")}
                          size="sm"
                          className="flex-1 h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Release Escrow
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Proportional Rental Yield Payout launcher */}
            <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-1.5">
                <Coins className="w-5 h-5 text-blue-500" /> Proportional Rent Payouts
              </h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                Disburse gathered rental dividends. Recalculates proportional holdings and TDS withholdings.
              </p>

              <form onSubmit={handleDistributeYield} className="space-y-4 pt-2">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Target Property SPV</label>
                  <select 
                    value={payoutPropId} onChange={(e) => setPayoutPropId(e.target.value)}
                    className="w-full h-11 border border-gray-200 bg-white rounded-xl text-sm font-bold text-gray-900 px-3 outline-none"
                  >
                    {properties.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Net Rent Collected (INR)</label>
                  <Input 
                    type="number" required value={payoutAmount} onChange={(e) => setPayoutAmount(Number(e.target.value))}
                    className="h-11 rounded-xl text-gray-900 font-bold"
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs font-semibold text-gray-500 space-y-1.5 shadow-inner">
                  <div className="flex justify-between">
                    <span>Tax Withholdings (TDS pools):</span>
                    <span className="text-red-500 font-bold">10% / 20% on the fly</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-gray-900 border-t border-gray-200 pt-1">
                    <span>Proportional Yield Disbursed:</span>
                    <span className="text-[#00d09c]">Net proportional</span>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={properties.length === 0}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
                >
                  Disburse Rent Yields
                </Button>
              </form>

              {payoutSuccess && (
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#e6fbf4] text-[#00d09c] border border-[#00d09c]/20 p-4 rounded-xl flex items-center gap-2 font-bold text-xs mt-4">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> Proportional yields successfully credited to token owners. TDS pooled to NSDL portal.
                </motion.div>
              )}
            </div>

          </div>

        </div>

        {/* Comprehensive Activity Logs (Audit Trails) Ledger */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#00d09c]" /> Comprehensive Activity Logs (Security Audit Trails)
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-semibold">Strict legally compliant ledger tracking system operational and user parameters chronologically.</p>
            </div>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                value={logSearchQuery}
                onChange={(e) => setLogSearchQuery(e.target.value)}
                className="pl-9 bg-gray-50 border-transparent focus-visible:ring-[#00d09c] focus-visible:bg-white text-gray-900 h-10 rounded-xl font-bold text-xs" 
                placeholder="Filter events (e.g. KYC, Sell)..." 
              />
            </div>
          </div>

          <div className="overflow-x-auto w-full overflow-y-auto max-h-[300px] rounded-2xl border border-gray-100">
            <Table>
              <TableHeader className="bg-gray-50 sticky top-0 z-10">
                <TableRow>
                  <TableHead className="text-gray-400 font-bold py-3 pl-4">Timestamp</TableHead>
                  <TableHead className="text-gray-400 font-bold">User Identity</TableHead>
                  <TableHead className="text-gray-400 font-bold">Operation Event</TableHead>
                  <TableHead className="text-gray-400 font-bold">Details</TableHead>
                  <TableHead className="text-gray-400 font-bold pr-4">Device</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.map((log, idx) => (
                  <TableRow key={idx} className="border-b border-gray-50 hover:bg-gray-50/20 text-xs font-bold text-gray-700">
                    <TableCell className="py-3 pl-4 text-gray-400 font-semibold">{new Date(log.timestamp).toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-blue-600">{log.userId}</TableCell>
                    <TableCell>
                      <Badge className={`border-none font-extrabold text-[9px] uppercase hover:opacity-90 ${
                        log.event.includes("Approved") || log.event.includes("Completed") || log.event.includes("Active") 
                        ? "bg-[#e6fbf4] text-[#00d09c]" 
                        : log.event.includes("Update") || log.event.includes("Revaluation")
                        ? "bg-blue-50 text-blue-600"
                        : "bg-gray-100 text-gray-500"
                      }`}>
                        {log.event}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-500 font-medium truncate max-w-[280px]">{log.details}</TableCell>
                    <TableCell className="text-gray-400 font-semibold pr-4">{log.device}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>

      </main>
      {/* Floating Demo Switcher Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link 
          href="/console" 
          className="flex items-center gap-2 bg-[#00d09c] text-white font-extrabold text-xs uppercase tracking-widest px-4 py-3 rounded-full hover:bg-emerald-600 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-[#00d09c] cursor-pointer"
        >
          <TrendingUp className="w-4 h-4 text-white" />
          <span>View Investor Console →</span>
        </Link>
      </div>
    </div>
  );
}
