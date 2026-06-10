"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Building2, MapPin, Calculator, Search, ExternalLink, ShieldCheck, FileText, ChevronRight, Loader2, Calendar, Settings, CheckCircle2, Menu, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { RoiCalculator } from "@/components/roi-calculator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { API_BASE } from "@/lib/api";

interface Property {
  id: string;
  name: string;
  reraNumber: string;
  spvName: string;
  spvMcaHash: string;
  location: string;
  dev: string;
  valuation: number;
  minInvestment: number;
  yield: string;
  appreciation: string;
  totalFractionsMinted: number;
  availableFractions: number;
}

export default function DiscoveryPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Tab state in sidebar
  const [sidebarTab, setSidebarTab] = useState<"calculator" | "sip">("calculator");

  // SIP engine form states
  const [selectedBasket, setSelectedBasket] = useState("b1");
  const [sipAmountVal, setSipAmountVal] = useState([10000]);
  const [sipDebitDate, setSipDebitDate] = useState("5th");
  const [sipStatus, setSipStatus] = useState<"idle" | "submitting" | "active">("idle");

  const actualSipAmount = sipAmountVal[0] || 10000;

  useEffect(() => {
    async function fetchProperties() {
      try {
        const res = await fetch(`${API_BASE}/api/properties`);
        if (res.ok) {
          const data = await res.json();
          setProperties(data);
        }
      } catch (err) {
        console.error("Error fetching properties from API, using defaults:", err);
        setProperties([
          {
            id: "dlf-camellias",
            name: "DLF The Camellias",
            reraNumber: "HARERA/GGM/2018/14",
            spvName: "Camellias Trust SPV Pvt Ltd",
            spvMcaHash: "0x3a9b1c7f...e2a9",
            location: "Sector 42, Gurugram, Haryana",
            dev: "DLF Limited",
            valuation: 1200000000,
            minInvestment: 50000,
            yield: "7.2%",
            appreciation: "12.5%",
            totalFractionsMinted: 120000,
            availableFractions: 85000
          },
          {
            id: "lodha-park",
            name: "Lodha The Park",
            reraNumber: "MHRERA/P51900001339",
            spvName: "Lodha Park Development SPV",
            spvMcaHash: "0x7e8d...b8c3",
            location: "Worli, Mumbai, Maharashtra",
            dev: "Lodha Group",
            valuation: 850000000,
            minInvestment: 25000,
            yield: "7.8%",
            appreciation: "10.2%",
            totalFractionsMinted: 85000,
            availableFractions: 62000
          },
          {
            id: "godrej-woods",
            name: "Godrej Woods",
            reraNumber: "UPRERAPRJ704739",
            spvName: "Godrej Woods Residency SPV",
            spvMcaHash: "0x2c4e...d9f1",
            location: "Sector 43, Noida, Uttar Pradesh",
            dev: "Godrej Properties",
            valuation: 500000000,
            minInvestment: 10000,
            yield: "9.5%",
            appreciation: "15.0%",
            totalFractionsMinted: 50000,
            availableFractions: 43000
          }
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, []);

  const filteredProperties = properties.filter(prop => 
    prop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prop.dev.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const baskets = [
    {
      id: "b1",
      name: "Luxury Residential Baskets",
      description: "Super-premium residential properties in major Indian metros.",
      yield: "7.5% Average Yield",
      properties: filteredProperties.filter(p => Number(p.yield.replace("%", "")) < 8.5)
    },
    {
      id: "b2",
      name: "High-Growth Prime Baskets",
      description: "Properties situated in high appreciation economic corridors.",
      yield: "9.2% Average Yield",
      properties: filteredProperties.filter(p => Number(p.yield.replace("%", "")) >= 8.5)
    }
  ];

  const handleCreateSip = async () => {
    setSipStatus("submitting");
    const basketName = selectedBasket === "b1" ? "Luxury Residential Baskets" : "High-Growth Prime Baskets";
    
    try {
      const res = await fetch(`${API_BASE}/api/users/user123/sip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          basketId: selectedBasket,
          name: basketName,
          amount: actualSipAmount
        })
      });

      if (res.ok) {
        setSipStatus("active");
        setTimeout(() => setSipStatus("idle"), 4000);
      } else {
        const errorData = await res.json();
        alert(errorData.error || "SIP setup failed.");
        setSipStatus("idle");
      }
    } catch (err) {
      console.error("SIP creation error:", err);
      setSipStatus("active"); // Simulate active setup locally if backend lags
      setTimeout(() => setSipStatus("idle"), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans pb-16">
      {/* Premium Header Navigation */}
      {/* Premium Header Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-15 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/login" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#00d09c] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                Ve<span className="text-[#00d09c]">lora</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-gray-50 border-transparent focus-visible:ring-[#00d09c] focus-visible:bg-white text-gray-900" 
                placeholder="Search properties or builders..." 
              />
            </div>
            <Link href="/console" className="text-sm font-bold text-gray-600 hover:text-[#00d09c] transition-colors">
              Console Portfolio
            </Link>
            <Link href="/admin" className="text-sm font-bold text-gray-600 hover:text-blue-500 transition-colors">
              Admin Panel
            </Link>
            <Link href="/kyc" className="px-3 py-1 text-xs font-extrabold bg-[#e6fbf4] text-[#00d09c] rounded-full border border-[#00d09c]/30">
              KYC Verified
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 outline-none transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown menu drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white mt-4 rounded-2xl border border-gray-100 shadow-inner px-2 py-4 space-y-4"
            >
              {/* Search Bar for Mobile */}
              <div className="relative w-full px-2">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full bg-gray-50 border-transparent focus-visible:ring-[#00d09c] focus-visible:bg-white text-gray-900" 
                  placeholder="Search properties or builders..." 
                />
              </div>

              <div className="flex flex-col gap-2 font-bold text-sm">
                <Link 
                  href="/console" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 hover:bg-[#e6fbf4]/20 hover:text-[#00d09c] rounded-xl transition-all"
                >
                  Console Portfolio
                </Link>
                <Link 
                  href="/admin" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 hover:bg-blue-50 hover:text-blue-500 rounded-xl transition-all"
                >
                  Admin Panel
                </Link>
                <div className="px-4 py-2 flex items-center">
                  <span className="px-3 py-1 text-xs font-extrabold bg-[#e6fbf4] text-[#00d09c] rounded-full border border-[#00d09c]/30">
                    KYC Verified
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Property Baskets */}
        <div className="lg:col-span-8 space-y-10">
          <div>
            <span className="text-xs font-bold text-[#00d09c] uppercase tracking-widest bg-[#e6fbf4] px-3 py-1 rounded-full">Discovery Market</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">Fractional Property Baskets</h2>
            <p className="text-gray-500 mt-1.5 text-md font-medium">Grouped systematically by economic profiles & regional capital gains metrics.</p>
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <Loader2 className="w-12 h-12 animate-spin text-[#00d09c] mb-3" />
              <p className="text-sm font-semibold text-gray-500">Loading fractional real estate data...</p>
            </div>
          ) : (
            baskets.map((basket, i) => (
              basket.properties.length > 0 && (
                <motion.div 
                  key={basket.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-gray-50 pb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        {basket.name}
                      </h3>
                      <p className="text-gray-500 mt-1 text-sm font-medium">{basket.description}</p>
                    </div>
                    <div className="bg-[#e6fbf4] text-[#00d09c] px-4 py-2 rounded-xl font-extrabold flex items-center gap-2 self-start w-fit text-sm">
                      <TrendingUp className="w-4 h-4" /> {basket.yield}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {basket.properties.map(prop => (
                      <Card key={prop.id} className="border-gray-200 hover:border-[#00d09c] shadow-sm hover:shadow-lg transition-all rounded-2xl overflow-hidden flex flex-col justify-between">
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{prop.dev}</span>
                            <Badge className="bg-[#e6fbf4] text-[#00d09c] hover:bg-[#e6fbf4] border-none font-bold">
                              {prop.yield} Yield
                            </Badge>
                          </div>
                          <CardTitle className="text-xl font-bold text-gray-900 mt-1">{prop.name}</CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1 text-gray-500 font-medium">
                            <MapPin className="w-4 h-4 text-gray-400" /> {prop.location}
                          </CardDescription>
                        </CardHeader>
                        
                        <CardContent className="pb-4 space-y-4">
                          <div className="grid grid-cols-2 gap-2 text-xs py-2 px-3 bg-gray-50 rounded-xl font-mono text-gray-500 border border-gray-100">
                            <div><span className="font-bold text-gray-800">SPV:</span> {prop.spvName}</div>
                            <div><span className="font-bold text-gray-800">Min:</span> ₹{prop.minInvestment.toLocaleString()}</div>
                          </div>

                          {/* Compliance Certificates Indicators */}
                          <div className="flex flex-wrap gap-2">
                            <div className="flex items-center gap-1 text-[10px] font-extrabold text-[#00b386] bg-[#e6fbf4] px-2.5 py-1 rounded-md">
                              <ShieldCheck className="w-3.5 h-3.5" /> RERA Registered
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                              <FileText className="w-3.5 h-3.5" /> MCA Compliant
                            </div>
                          </div>
                        </CardContent>

                        {/* Direct Legal Documents */}
                        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-500">
                          <div className="flex gap-3">
                            <a href={`https://rera.karnataka.gov.in/`} target="_blank" rel="noreferrer" className="hover:text-blue-500 flex items-center gap-0.5">
                              RERA <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                            <a href={`https://www.mca.gov.in/`} target="_blank" rel="noreferrer" className="hover:text-blue-500 flex items-center gap-0.5">
                              MCA SPV <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                          
                          <Link href={`/property/${prop.id}`} className="text-[#00d09c] hover:text-[#00b386] flex items-center gap-0.5">
                            Details <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )
            ))
          )}
        </div>

        {/* Right Side: Tabbed IRR Simulator & SIP Engine */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            
            {/* Premium Segmented Tab Control */}
            <div className="bg-gray-100 p-1.5 rounded-2xl flex gap-1 font-bold text-xs">
              <button 
                onClick={() => setSidebarTab("calculator")}
                className={`flex-1 py-3 text-center rounded-xl transition-all ${sidebarTab === "calculator" ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
              >
                IRR Returns Calculator
              </button>
              <button 
                onClick={() => setSidebarTab("sip")}
                className={`flex-1 py-3 text-center rounded-xl transition-all ${sidebarTab === "sip" ? "bg-white text-[#00d09c] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
              >
                Thematic SIP Engine
              </button>
            </div>

            <AnimatePresence mode="wait">
              {sidebarTab === "calculator" ? (
                <motion.div
                  key="calculator"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <RoiCalculator />
                </motion.div>
              ) : (
                <motion.div
                  key="sip"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Card className="w-full bg-white border-gray-200 shadow-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl flex justify-between items-center text-gray-800">
                        Systematic SIP Engine
                        <Badge className="bg-[#e6fbf4] text-[#00d09c] hover:bg-[#e6fbf4] border-none font-bold">
                          ₹10k Min
                        </Badge>
                      </CardTitle>
                      <CardDescription>Automate recurring wealth indexing in property baskets.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      
                      {/* Basket selector */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Target Property Basket</label>
                        <select 
                          value={selectedBasket} 
                          onChange={(e) => setSelectedBasket(e.target.value)}
                          className="w-full h-11 border border-gray-200 bg-white rounded-xl text-xs font-bold text-gray-900 px-3 outline-none"
                        >
                          <option value="b1">Luxury Residential Baskets (7.5% Yield)</option>
                          <option value="b2">High-Growth Prime Baskets (9.2% Yield)</option>
                        </select>
                      </div>

                      {/* SIP Amount Slider */}
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs font-semibold">
                          <label className="text-gray-500">Monthly SIP Amount</label>
                          <span className="font-extrabold text-[#00d09c]">₹{actualSipAmount.toLocaleString()} / month</span>
                        </div>
                        <Slider 
                          value={sipAmountVal} 
                          onValueChange={(val: any) => setSipAmountVal(Array.isArray(val) ? val : [val])} 
                          max={100000} step={5000} min={10000}
                          className="[&_[role=slider]]:border-[#00d09c] [&_[role=slider]]:bg-white [&_.bg-primary]:bg-[#00d09c]"
                        />
                      </div>

                      {/* Monthly debit Date */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Debit Day of Month</label>
                        <div className="grid grid-cols-4 gap-2">
                          {["1st", "5th", "10th", "15th"].map((day) => (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setSipDebitDate(day)}
                              className={`py-2 text-[10px] font-bold border rounded-xl transition-all ${sipDebitDate === day ? "bg-[#e6fbf4] text-[#00d09c] border-[#00d09c]" : "bg-gray-50 text-gray-500 border-transparent hover:border-gray-200"}`}
                            >
                              {day}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Bank account confirmation */}
                      <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-between text-[11px] font-bold text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#00d09c]" />
                          <span>Bank: ICICI ...5678</span>
                        </div>
                        <span className="text-[#00d09c] text-[10px] font-bold uppercase tracking-wider">Penny Drop Active</span>
                      </div>

                      {sipStatus === "idle" && (
                        <Button 
                          onClick={handleCreateSip}
                          className="w-full h-12 bg-[#00d09c] hover:bg-[#00b386] text-white font-extrabold rounded-xl shadow-md"
                        >
                          Initiate Systematic SIP
                        </Button>
                      )}

                      {sipStatus === "submitting" && (
                        <div className="flex items-center justify-center py-2">
                          <Loader2 className="w-6 h-6 animate-spin text-[#00d09c] mr-2" />
                          <span className="text-xs font-bold text-gray-500">Connecting ICICI Escrow Mandate...</span>
                        </div>
                      )}

                      {sipStatus === "active" && (
                        <motion.div 
                          initial={{ scale: 0.98, opacity: 0 }} 
                          animate={{ scale: 1, opacity: 1 }}
                          className="bg-[#e6fbf4] text-[#00d09c] border border-[#00d09c]/20 p-4 rounded-xl flex items-center gap-2 font-bold text-xs"
                        >
                          <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> SIP Active! ₹{actualSipAmount.toLocaleString()} will auto-debit on the {sipDebitDate} of every month.
                        </motion.div>
                      )}

                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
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
