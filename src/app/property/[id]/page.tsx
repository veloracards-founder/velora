"use client";

import { use, useState, useEffect } from "react";
import {
  ArrowLeft, Building2, MapPin, TrendingUp, Info, ExternalLink,
  ShieldCheck, FileText, CheckCircle2, Loader2, Lock, AlertTriangle,
  BarChart2, Star, Users
} from "lucide-react";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CheckoutDrawer } from "@/components/checkout-drawer";
import { AreaAppreciationChart } from "@/components/area-appreciation-chart";
import { BuilderTrackRecordChart } from "@/components/builder-track-record-chart";
import { API_BASE } from "@/lib/api";

// Mock fallbacks
const propertiesDB: Record<string, any> = {
  "dlf-camellias": {
    id: "dlf-camellias",
    name: "DLF The Camellias",
    location: "Sector 42, Gurugram, Haryana",
    dev: "DLF Limited",
    yield: "7.2%",
    appreciation: "12.5%",
    valuation: 1200000000,
    reraNumber: "HARERA/GGM/2018/14",
    spvName: "Camellias Trust SPV Pvt Ltd",
    spvMcaHash: "0x3a9b1c7f...e2a9",
    minInvestment: 50000,
    about: "The Camellias is DLF's latest ultra-luxury residential offering in DLF 5, Gurugram. It offers unparalleled views, expansive living spaces, and a world-class clubhouse. It is designed to be India's finest address, setting new benchmarks in luxury living.",
    builder: "DLF is India's largest publicly listed real estate company, with residential, commercial, and retail properties in 15 states and 24 cities. Known for defining the skyline of Gurugram.",
    history: [
      { month: "Jan", price: 10000 }, { month: "Feb", price: 10200 }, { month: "Mar", price: 10500 },
      { month: "Apr", price: 10400 }, { month: "May", price: 10800 }, { month: "Jun", price: 11200 },
    ],
    investorCount: 1284,
    rating: 4.8,
  },
  "lodha-park": {
    id: "lodha-park",
    name: "Lodha The Park",
    location: "Worli, Mumbai, Maharashtra",
    dev: "Lodha Group",
    yield: "7.8%",
    appreciation: "10.2%",
    valuation: 850000000,
    reraNumber: "MHRERA/P51900001339",
    spvName: "Lodha Park Development SPV",
    spvMcaHash: "0x7e8d...b8c3",
    minInvestment: 25000,
    about: "Located in the heart of South Mumbai, Lodha The Park is a 17-acre development set around a 7-acre private park. It features premium residences, a clubhouse, and views of the Arabian Sea and the Bandra-Worli Sea Link.",
    builder: "Lodha Group (Macrotech Developers) is one of India's top real estate developers, famous for delivering premium residential and commercial spaces globally, including Trump Tower Mumbai.",
    history: [
      { month: "Jan", price: 8000 }, { month: "Feb", price: 8100 }, { month: "Mar", price: 8300 },
      { month: "Apr", price: 8250 }, { month: "May", price: 8400 }, { month: "Jun", price: 8600 },
    ],
    investorCount: 892,
    rating: 4.7,
  },
  "godrej-woods": {
    id: "godrej-woods",
    name: "Godrej Woods",
    location: "Sector 43, Noida, Uttar Pradesh",
    dev: "Godrej Properties",
    yield: "9.5%",
    appreciation: "15.0%",
    valuation: 500000000,
    reraNumber: "UPRERAPRJ704739",
    spvName: "Godrej Woods Residency SPV",
    spvMcaHash: "0x2c4e...d9f1",
    minInvestment: 10000,
    about: "Godrej Woods in Sector 43, Noida, brings the lush green environment into luxury living. It features dense urban forestry, a cascading waterway, and elevated walkways, offering a unique living experience.",
    builder: "Godrej Properties brings the Godrej Group philosophy of innovation, sustainability, and excellence to the real estate industry. Each development combines a 125-year legacy with cutting-edge design.",
    history: [
      { month: "Jan", price: 5000 }, { month: "Feb", price: 5150 }, { month: "Mar", price: 5400 },
      { month: "Apr", price: 5600 }, { month: "May", price: 5900 }, { month: "Jun", price: 6200 },
    ],
    investorCount: 2108,
    rating: 4.9,
  },
  "prestige-golfshire": {
    id: "prestige-golfshire",
    name: "Prestige Golfshire",
    location: "Nandi Hills, Bengaluru, Karnataka",
    dev: "Prestige Group",
    yield: "8.9%",
    appreciation: "11.8%",
    valuation: 950000000,
    reraNumber: "K RERA/1251/309/PR/170916/000109",
    spvName: "Prestige Golfshire Estate SPV",
    spvMcaHash: "0x5a1d...c9b2",
    minInvestment: 15000,
    about: "Set to the backdrop of the picturesque Nandi Hills, Prestige Golfshire is a premium golf-themed residential development. It spans 275 acres and includes ultra-luxury mansions, a luxury hotel, and an 18-hole championship golf course.",
    builder: "The Prestige Group is one of South India's leading property developers. With over 250 completed projects, they are known for their signature developments in residential, commercial, retail, and hospitality.",
    history: [
      { month: "Jan", price: 7000 }, { month: "Feb", price: 7050 }, { month: "Mar", price: 7200 },
      { month: "Apr", price: 7400 }, { month: "May", price: 7350 }, { month: "Jun", price: 7600 },
    ],
    investorCount: 643,
    rating: 4.6,
  },
};

// Investor fear-busting trust signals
const TRUST_SIGNALS = [
  { icon: "🔒", title: "SPV-Backed Security", desc: "Your investment is held in a registered Special Purpose Vehicle — legally separate from Velora's balance sheet." },
  { icon: "📋", title: "RERA Registered", desc: "Every project undergoes mandatory RERA verification before listing. Only legally compliant projects are shown." },
  { icon: "💧", title: "Escrow-Protected Capital", desc: "All funds are held in escrow with ICICI Bank until the investment round closes. Zero default risk during transit." },
  { icon: "📈", title: "Exit Anytime", desc: "List your fraction tokens on Velora's secondary market at any time. We target 5–7 day settlement." },
];

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProperty() {
      if (!resolvedParams.id) return;
      try {
        const res = await fetch(`${API_BASE}/api/properties/${resolvedParams.id}`);
        if (res.ok) {
          const apiData = await res.json();
          if (!apiData.history) {
            apiData.history = propertiesDB[resolvedParams.id]?.history || [
              { month: "Jan", price: 10 }, { month: "Feb", price: 10.5 }, { month: "Mar", price: 11 },
            ];
          }
          if (!apiData.investorCount) apiData.investorCount = propertiesDB[resolvedParams.id]?.investorCount || 500;
          if (!apiData.rating) apiData.rating = propertiesDB[resolvedParams.id]?.rating || 4.5;
          setData(apiData);
        } else {
          setData(propertiesDB[resolvedParams.id] || propertiesDB["dlf-camellias"]);
        }
      } catch (err) {
        console.error("Error fetching property from API, using fallback DB:", err);
        setData(propertiesDB[resolvedParams.id] || propertiesDB["dlf-camellias"]);
      } finally {
        setLoading(false);
      }
    }
    fetchProperty();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#00d09c]" />
      </div>
    );
  }

  if (!data) return null;

  /* ─── KYC_GATE_DISABLED ───────────────────────────────────────────────────
  // Uncomment this block when KYC enforcement is ready to activate:
  //
  // const isLoggedIn = typeof window !== "undefined" && !!localStorage.getItem("velora_user_session");
  // const isKycDone  = typeof window !== "undefined" && !!localStorage.getItem("velora_kyc_complete");
  //
  // if (!isLoggedIn) {
  //   return <LoginPromptModal message="Please login to invest in this property." />;
  // }
  // if (!isKycDone) {
  //   return <KycRequiredModal />;  // redirects to /kyc
  // }
  ─── END KYC_GATE_DISABLED ─────────────────────────────────────────────── */

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-900 font-sans pb-16">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 px-6 py-4 flex items-center justify-between shadow-sm">
        <Link href="/discovery" className="flex items-center text-gray-500 hover:text-gray-900 font-bold transition-colors text-sm">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Discovery
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
            <Users className="w-4 h-4" />
            <span>{data.investorCount?.toLocaleString()} investors</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{data.rating}</span>
          </div>
          <Link href="/console" className="text-sm font-bold text-gray-500 hover:text-gray-900">Portfolio</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 md:px-6 mt-8">

        {/* ─── Header Section ─── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-gray-100 pb-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="flex items-center gap-1 text-xs font-bold text-[#00b386] bg-[#e6fbf4] px-3 py-1 rounded-md">
                <ShieldCheck className="w-4 h-4" /> RERA REGISTERED
              </span>
              <span className="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-md">
                <FileText className="w-4 h-4" /> SPV INCORPORATED
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{data.name}</h1>
            <p className="text-gray-500 mt-2 flex items-center text-lg font-medium">
              <MapPin className="w-5 h-5 mr-1.5 text-gray-400" /> {data.location}
            </p>
          </div>
          <div className="w-full md:w-auto bg-white p-6 rounded-3xl border border-gray-100 shadow-sm md:max-w-xs flex-1">
            <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
              <span>TARGET APPRECIATION</span>
              <span>RENTAL YIELD</span>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-extrabold text-gray-800">{data.appreciation || "12.0%"}</span>
              <span className="text-xl font-extrabold text-[#00d09c]">{data.yield || "8.0%"}</span>
            </div>
            <CheckoutDrawer
              propertyId={data.id}
              propertyName={data.name}
              developer={data.dev}
              minInvestment={data.minInvestment}
            />
          </div>
        </div>

        {/* ─── Main Grid ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-500" /> About the Project
              </h2>
              <p className="text-gray-600 leading-relaxed text-md font-medium">{data.about}</p>
            </div>

            {/* Builder */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-gray-500" /> Builder Portfolio: {data.dev}
              </h2>
              <p className="text-gray-600 leading-relaxed text-md font-medium">{data.builder}</p>
            </div>

            {/* Document Trust Portal */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00d09c]" /> Document Trust Portal & Escrow Ledger
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a href="https://rera.karnataka.gov.in" target="_blank" rel="noreferrer"
                  className="p-4 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-100 rounded-2xl flex flex-col justify-between transition-all">
                  <div className="text-blue-600 font-extrabold text-xs mb-1">RERA CERTIFICATE</div>
                  <div className="text-xs font-bold text-gray-700 mt-2 truncate">{data.reraNumber}</div>
                  <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-0.5 font-bold">
                    View Registry <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
                <a href="https://www.mca.gov.in" target="_blank" rel="noreferrer"
                  className="p-4 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-100 rounded-2xl flex flex-col justify-between transition-all">
                  <div className="text-blue-600 font-extrabold text-xs mb-1">SPV MCA REGISTRATION</div>
                  <div className="text-xs font-bold text-gray-700 mt-2 truncate">{data.spvName}</div>
                  <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-0.5 font-bold">
                    View MCA Filing <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
                <a href="https://www.icicibank.com" target="_blank" rel="noreferrer"
                  className="p-4 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-100 rounded-2xl flex flex-col justify-between transition-all">
                  <div className="text-blue-600 font-extrabold text-xs mb-1">TITLE DILIGENCE REPORT</div>
                  <div className="text-xs font-bold text-gray-700 mt-2">Certified Clean Deed</div>
                  <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-0.5 font-bold">
                    View Auditor PDF <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              </div>
            </div>

            {/* ════════════════════════════════════════════════════════════
              TRUST BUILDER SECTION — Investor Fear Minimisation
            ════════════════════════════════════════════════════════════ */}

            {/* Investor Concerns → Trust Signals */}
            <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-6 md:p-8 border border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#00d09c] animate-pulse" />
                <span className="text-xs font-extrabold text-[#00d09c] uppercase tracking-widest">Why Invest With Confidence</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">We address every investor concern upfront</h2>
              <p className="text-slate-400 text-sm mb-6">
                We know real estate investment comes with questions. Here's exactly how Velora protects you.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TRUST_SIGNALS.map((signal) => (
                  <div key={signal.title} className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">{signal.icon}</span>
                      <div>
                        <div className="font-bold text-white text-sm mb-1">{signal.title}</div>
                        <div className="text-slate-400 text-xs font-medium leading-relaxed">{signal.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart 1: Nearby Area Price Appreciation */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 className="w-5 h-5 text-[#00d09c]" />
                <h2 className="text-2xl font-bold text-gray-900">Area Market Intelligence</h2>
              </div>
              <p className="text-gray-500 text-sm mb-5 font-medium">
                <AlertTriangle className="w-4 h-4 inline-block mr-1 text-amber-500" />
                <strong>Is the area actually growing?</strong> Here's independent data from comparable projects in the same micro-market.
              </p>
              <AreaAppreciationChart
                propertyId={data.id}
                location={data.location}
              />
            </div>

            {/* Chart 2: Builder Track Record */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-400" />
                <h2 className="text-2xl font-bold text-gray-900">Builder Track Record</h2>
              </div>
              <p className="text-gray-500 text-sm mb-5 font-medium">
                <AlertTriangle className="w-4 h-4 inline-block mr-1 text-amber-500" />
                <strong>Can I trust this builder?</strong> See the price appreciation delivered on {data.dev}'s past completed projects.
              </p>
              <BuilderTrackRecordChart developer={data.dev} />
            </div>

          </div>

          {/* Right Column: Price Trend */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 sticky top-28">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Index Price (1 Token)</h3>
              <p className="text-xs text-gray-400 mb-6 font-medium">Historical index mapping value of 1 Square Inch fraction.</p>

              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.history} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af", fontWeight: "bold" }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9ca3af", fontWeight: "bold" }} tickFormatter={(val) => `₹${val}`} />
                    <Tooltip
                      contentStyle={{ borderRadius: "16px", border: "1px solid #f3f4f6", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.05)" }}
                      formatter={(value: any) => [`₹${value}`, "Price Index"]}
                    />
                    <Line
                      type="monotone" dataKey="price" stroke="#00d09c" strokeWidth={3}
                      dot={{ r: 4, fill: "#00d09c", strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: "#00d09c", stroke: "#e6fbf4", strokeWidth: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Velora guarantee badge */}
              <div className="mt-5 bg-[#e6fbf4] border border-[#00d09c]/30 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#00d09c]" />
                  <span className="font-bold text-[#00b386] text-sm">Velora Guarantee</span>
                </div>
                <p className="text-xs text-gray-600 font-medium leading-relaxed">
                  All prices independently audited quarterly. Valuations are based on registered sale deed data — not builder claims.
                </p>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { label: "Min. Investment", value: `₹${(data.minInvestment || 10000).toLocaleString()}` },
                  { label: "Rental Yield", value: data.yield || "8.0%" },
                  { label: "Target Appreciation", value: data.appreciation || "12.0%" },
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center text-sm py-1.5 border-b border-gray-50">
                    <span className="text-gray-500 font-medium">{stat.label}</span>
                    <span className="font-extrabold text-gray-900">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
