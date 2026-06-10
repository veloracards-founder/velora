"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Landmark, KeyRound, Loader2, Lock, UserCheck, AlertCircle } from "lucide-react";
import Link from "next/link";
import { API_BASE } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState("");
  const [pin, setPin] = useState("");
  const [token2fa, setToken2fa] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Clear any existing session upon hitting the login screen
  useEffect(() => {
    localStorage.removeItem("velora_admin_session");
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeId, pin, token2fa })
      });

      if (res.ok) {
        setSuccess(true);
        localStorage.setItem("velora_admin_session", "active");
        setTimeout(() => {
          router.push("/admin");
        }, 1200);
      } else {
        const errData = await res.json();
        setError(errData.error || "Access Denied: Invalid Administrative Credentials.");
      }
    } catch (err) {
      console.error(err);
      setError("Network error connecting to the Back-Office validation server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-6 text-slate-100 font-sans relative overflow-hidden">
      {/* Dynamic Security Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      
      {/* Decorative Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]" />

      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden z-10">
        {/* Dynamic Top Security Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500" />

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <motion.div 
              animate={{ rotate: success ? 360 : 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className={`p-3 rounded-2xl ${success ? 'bg-emerald-950 border border-emerald-500/30' : 'bg-slate-800/80 border border-slate-700/50'}`}
            >
              <Landmark className={`w-10 h-10 ${success ? 'text-emerald-400' : 'text-blue-400'}`} />
            </motion.div>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">
            Velora<span className="text-blue-500 font-semibold"> Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-wider">Secure Operator Gateway</p>
        </div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center space-y-4"
            >
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500">
                  <UserCheck className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-emerald-400">Identity Authenticated</h3>
              <p className="text-sm text-slate-400">Loading secure administrative session ledger...</p>
              <Loader2 className="w-8 h-8 animate-spin text-emerald-400 mx-auto mt-4" />
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleLogin}
              className="space-y-5"
            >
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-950/60 border border-red-500/30 p-4 rounded-2xl flex items-start gap-2.5 text-xs text-red-400 font-semibold"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
                  <span>{error}</span>
                </motion.div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Operator Employee ID</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500">ID</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter Employee ID (e.g. ADM-789)"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-950/80 border border-slate-800 focus:border-blue-500 focus:bg-slate-950 rounded-2xl text-sm font-bold tracking-wide outline-none transition-all placeholder:text-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Administrative Access PIN</label>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="Enter 4-Digit PIN (e.g. 7890)"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-950/80 border border-slate-800 focus:border-blue-500 focus:bg-slate-950 rounded-2xl text-sm font-bold tracking-widest outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Google 2FA Authenticator Token</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="Enter 6-Digit Mock 2FA (e.g. 999999)"
                    value={token2fa}
                    onChange={(e) => setToken2fa(e.target.value.replace(/\D/g, ""))}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-950/80 border border-slate-800 focus:border-blue-500 focus:bg-slate-950 rounded-2xl text-sm font-bold tracking-widest outline-none transition-all placeholder:text-slate-600 placeholder:tracking-normal text-white"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading || employeeId.length < 3 || pin.length < 4 || token2fa.length < 6}
                  className="w-full h-13 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-extrabold text-md rounded-2xl transition-all shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Verifying Authority...</span>
                    </>
                  ) : (
                    <span>Authorize ERP Credentials</span>
                  )}
                </button>
              </div>

              <div className="text-center pt-3">
                <Link 
                  href="/login" 
                  className="text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" /> Go to Investor Client Login
                </Link>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
