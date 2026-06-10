"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, Smartphone, KeyRound, Fingerprint, Loader2,
  Landmark, Lock, AlertCircle, UserCheck, Mail, Phone,
  ArrowRight, Eye, EyeOff, ChevronRight, Building2
} from "lucide-react";
import Link from "next/link";
import { API_BASE } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  // Unified Role Switcher State
  const [role, setRole] = useState<"user" | "admin">("user");

  // Input mode: email or phone
  const [inputMode, setInputMode] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"entry" | "otp" | "biometrics" | "loading">("entry");

  // User input values
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [bioScanning, setBioScanning] = useState(false);

  // Administrative Portal States
  const [employeeId, setEmployeeId] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [token2fa, setToken2fa] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [adminSuccess, setAdminSuccess] = useState(false);

  // Auto-detect input type as user types
  const handleInputChange = (value: string) => {
    setPhoneOrEmail(value);
    // If starts with digit and no @, assume phone
    if (/^[0-9]/.test(value) && !value.includes("@")) {
      setInputMode("phone");
    } else if (value.includes("@") || /[a-zA-Z]/.test(value)) {
      setInputMode("email");
    }
  };

  const isEntryValid = () => {
    if (inputMode === "phone") return phoneOrEmail.replace(/\\D/g, "").length >= 10;
    return phoneOrEmail.includes("@") && phoneOrEmail.includes(".") && phoneOrEmail.length > 5;
  };

  // Clear any existing session upon loading the login page
  useEffect(() => {
    localStorage.removeItem("velora_admin_session");
    localStorage.removeItem("velora_user_session");
  }, []);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEntryValid()) return;
    setStep("otp");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setStep("biometrics");
  };

  const handleBiometrics = () => {
    setBioScanning(true);
    setTimeout(() => {
      setBioScanning(false);
      setStep("loading");
      setTimeout(() => {
        localStorage.setItem("velora_user_session", "active");
        router.push("/discovery");
      }, 1500);
    }, 2000);
  };

  const handleSkipBiometrics = () => {
    setStep("loading");
    setTimeout(() => {
      localStorage.setItem("velora_user_session", "active");
      router.push("/discovery");
    }, 1500);
  };

  // Guest explore — no login required
  const handleGuestExplore = () => {
    localStorage.setItem("velora_guest_mode", "true");
    router.push("/discovery");
  };

  // Back-office validation submit
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    setAdminLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeId, pin, token2fa })
      });
      if (res.ok) {
        setAdminSuccess(true);
        localStorage.setItem("velora_admin_session", "active");
        setTimeout(() => { router.push("/admin"); }, 1200);
      } else {
        const errData = await res.json();
        setAdminError(errData.error || "Access Denied: Invalid Administrative Credentials.");
      }
    } catch (err) {
      console.error(err);
      setAdminError("Error connecting to the Back-Office validation server.");
    } finally {
      setAdminLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0fdf8] via-[#f8f9fa] to-[#eff6ff] flex items-center justify-center p-6 text-gray-900 font-sans relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-20" />

      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#00d09c]/8 rounded-full blur-[80px]" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/8 rounded-full blur-[80px]" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand Header above card */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="flex justify-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#00d09c] rounded-xl flex items-center justify-center shadow-md shadow-[#00d09c]/20">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-3xl font-black tracking-tight">
                Ve<span className="text-[#00d09c]">lora</span>
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">
            Fractional Real Estate Platform
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.06)] relative overflow-hidden"
        >
          {/* Dynamic Top Theme Accent */}
          <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r transition-all duration-500 ${role === "user" ? "from-[#00d09c] to-emerald-400" : "from-blue-600 to-indigo-500"}`} />

          {/* Sliding Dual-Role Tabs Selector */}
          <div className="flex bg-gray-100/80 p-1.5 rounded-2xl mb-6 border border-gray-200/50">
            <button
              type="button"
              onClick={() => { setRole("user"); setAdminError(""); }}
              className={`flex-1 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${role === "user" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            >
              🏠 Investor Portal
            </button>
            <button
              type="button"
              onClick={() => { setRole("admin"); setAdminError(""); }}
              className={`flex-1 py-2.5 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${role === "admin" ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
            >
              🏦 Admin Console
            </button>
          </div>

          <AnimatePresence mode="wait">
            {/* ——— INVESTOR PORTAL ——— */}
            {role === "user" && (
              <motion.div
                key="user-flow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.22 }}
              >
                <AnimatePresence mode="wait">
                  {/* Step: Entry (phone or email) */}
                  {step === "entry" && (
                    <motion.div key="entry" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 15 }}>
                      <div className="mb-5">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome back</h2>
                        <p className="text-sm text-gray-400 font-medium">Sign in with your phone or email to invest</p>
                      </div>

                      {/* Toggle: Phone / Email */}
                      <div className="flex gap-2 mb-4">
                        <button
                          type="button"
                          onClick={() => setInputMode("phone")}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${inputMode === "phone" ? "bg-[#e6fbf4] text-[#00b386] border-[#00d09c]/30" : "bg-gray-50 text-gray-400 border-gray-200"}`}
                        >
                          <Phone className="w-3.5 h-3.5" /> Phone
                        </button>
                        <button
                          type="button"
                          onClick={() => setInputMode("email")}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${inputMode === "email" ? "bg-[#e6fbf4] text-[#00b386] border-[#00d09c]/30" : "bg-gray-50 text-gray-400 border-gray-200"}`}
                        >
                          <Mail className="w-3.5 h-3.5" /> Email
                        </button>
                      </div>

                      <form onSubmit={handleSendOtp} className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                            {inputMode === "phone" ? "Mobile Number" : "Email Address"}
                          </label>
                          <div className="relative">
                            {inputMode === "phone"
                              ? <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                              : <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            }
                            <input
                              type={inputMode === "phone" ? "tel" : "email"}
                              required
                              placeholder={inputMode === "phone" ? "Enter 10-digit mobile number" : "Enter your email address"}
                              maxLength={inputMode === "phone" ? 10 : 100}
                              value={phoneOrEmail}
                              onChange={(e) => handleInputChange(e.target.value)}
                              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-transparent focus:border-[#00d09c] focus:bg-white rounded-2xl text-base font-bold tracking-wide outline-none transition-all placeholder:text-gray-400 placeholder:font-normal"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={!isEntryValid()}
                          className="w-full py-3.5 bg-[#00d09c] hover:bg-[#00b386] disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold text-sm rounded-2xl transition-all shadow-md shadow-[#00d09c]/10 cursor-pointer flex items-center justify-center gap-2"
                        >
                          Send OTP Verification <ArrowRight className="w-4 h-4" />
                        </button>
                      </form>

                      {/* Divider */}
                      <div className="flex items-center gap-3 my-4">
                        <div className="flex-1 h-px bg-gray-100" />
                        <span className="text-xs font-bold text-gray-300">OR</span>
                        <div className="flex-1 h-px bg-gray-100" />
                      </div>

                      {/* Guest explore CTA */}
                      <button
                        type="button"
                        onClick={handleGuestExplore}
                        className="w-full py-3 border-2 border-dashed border-gray-200 hover:border-[#00d09c]/50 text-gray-500 hover:text-[#00b386] font-semibold text-sm rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 group"
                      >
                        <Building2 className="w-4 h-4 group-hover:text-[#00d09c] transition-colors" />
                        Explore properties as Guest
                        <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                      </button>
                      <p className="text-center text-[10px] text-gray-400 mt-2 font-medium">
                        Login required only to invest. Browse freely!
                      </p>

                      {/* Trust badges */}
                      <div className="flex justify-center gap-3 mt-5 flex-wrap">
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00d09c]" /> SEBI Compliant
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00d09c]" /> RERA Verified
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00d09c]" /> MCA Registered
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step: OTP */}
                  {step === "otp" && (
                    <motion.form
                      key="otp"
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 15 }}
                      onSubmit={handleVerifyOtp}
                      className="space-y-5"
                    >
                      <div className="mb-5">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">OTP Sent!</h2>
                        <p className="text-sm text-gray-400 font-medium">
                          We sent a 6-digit code to <span className="font-bold text-gray-700">{phoneOrEmail}</span>
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Verification Code</label>
                        <div className="relative">
                          <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            required
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\\D/g, ""))}
                            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-transparent focus:border-[#00d09c] focus:bg-white rounded-2xl text-lg font-bold tracking-widest outline-none transition-all placeholder:text-gray-400 placeholder:tracking-normal"
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <button type="button" onClick={() => setStep("entry")} className="text-[10px] text-gray-400 hover:text-gray-600 font-medium cursor-pointer">← Change number/email</button>
                          <p className="text-[10px] text-gray-400 font-medium">Resend OTP in 30s</p>
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={otp.length < 6}
                        className="w-full py-3.5 bg-[#00d09c] hover:bg-[#00b386] disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold text-sm rounded-2xl transition-all shadow-md shadow-[#00d09c]/10 cursor-pointer"
                      >
                        Verify & Continue →
                      </button>
                    </motion.form>
                  )}

                  {/* Step: Biometrics */}
                  {step === "biometrics" && (
                    <motion.div
                      key="biometrics"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      className="text-center space-y-5"
                    >
                      <div className="mb-2">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">Quick Login</h2>
                        <p className="text-sm text-gray-400 font-medium">Enable biometric for faster sign-ins</p>
                      </div>
                      <div className="flex justify-center py-2">
                        <div className="relative">
                          {bioScanning && (
                            <motion.div
                              className="absolute inset-x-0 h-1 bg-[#00d09c] z-10 opacity-70"
                              animate={{ y: [0, 80, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            />
                          )}
                          <button
                            onClick={handleBiometrics}
                            disabled={bioScanning}
                            className={`p-5 rounded-full border-2 transition-all relative cursor-pointer ${bioScanning ? "border-[#00d09c] bg-[#e6fbf4]" : "border-gray-200 hover:border-[#00d09c] bg-gray-50"}`}
                          >
                            <Fingerprint className={`w-16 h-16 ${bioScanning ? "text-[#00d09c]" : "text-gray-400"}`} />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 font-medium px-4">
                        {bioScanning ? "Scanning..." : "Touch ID / Face ID for instant access"}
                      </p>
                      <div className="flex gap-3">
                        <button onClick={handleSkipBiometrics} className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 font-bold rounded-2xl transition-all text-gray-500 text-sm cursor-pointer">
                          Skip for now
                        </button>
                        <button onClick={handleBiometrics} disabled={bioScanning} className="flex-1 py-3 bg-[#00d09c] hover:bg-[#00b386] text-white font-bold rounded-2xl transition-all shadow-md text-sm cursor-pointer">
                          Scan Fingerprint
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step: Loading */}
                  {step === "loading" && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-10 flex flex-col items-center justify-center space-y-4"
                    >
                      <Loader2 className="w-12 h-12 animate-spin text-[#00d09c]" />
                      <h3 className="text-lg font-bold text-gray-800">Setting up your account...</h3>
                      <p className="text-xs text-gray-400 font-semibold">Redirecting to Discovery</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* ——— ADMIN CONSOLE PORTAL ——— */}
            {role === "admin" && (
              <motion.div
                key="admin-flow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.22 }}
              >
                <div className="mb-5">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Admin Access</h2>
                  <p className="text-sm text-gray-400 font-medium">Back-office operator authentication</p>
                </div>

                <AnimatePresence mode="wait">
                  {adminSuccess ? (
                    <motion.div key="admin-success" className="py-8 text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-500">
                          <UserCheck className="w-6 h-6 text-emerald-500" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-emerald-500">Operator Authenticated</h3>
                      <p className="text-xs text-gray-500 font-medium">Initiating ledger console...</p>
                      <Loader2 className="w-6 h-6 animate-spin text-emerald-500 mx-auto mt-2" />
                    </motion.div>
                  ) : (
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      {/* Sandbox Prefill */}
                      <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 text-xs font-semibold text-blue-700">
                        <span className="font-bold block uppercase tracking-wider mb-1 text-[10px]">Developer Sandbox</span>
                        <button
                          type="button"
                          onClick={() => { setEmployeeId("ADM-789"); setPin("7890"); setToken2fa("999999"); }}
                          className="w-full mt-2 h-9 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer"
                        >
                          ⚡ Prefill Admin Credentials
                        </button>
                      </div>

                      {adminError && (
                        <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 border border-red-200 p-3 rounded-2xl flex items-start gap-2 text-xs text-red-500 font-semibold">
                          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span>{adminError}</span>
                        </motion.div>
                      )}

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Employee ID</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-gray-400">ID</span>
                          <input type="text" required placeholder="e.g. ADM-789" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl text-sm font-bold outline-none transition-all placeholder:text-gray-400" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Secret PIN</label>
                        <div className="relative">
                          <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input type={showPin ? "text" : "password"} required maxLength={4} placeholder="4-digit PIN" value={pin} onChange={(e) => setPin(e.target.value.replace(/\\D/g, ""))}
                            className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl text-sm font-bold tracking-widest outline-none transition-all placeholder:text-gray-400 placeholder:tracking-normal" />
                          <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
                            {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">2FA Token</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input type="text" required maxLength={6} placeholder="6-digit token" value={token2fa} onChange={(e) => setToken2fa(e.target.value.replace(/\\D/g, ""))}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl text-sm font-bold tracking-widest outline-none transition-all placeholder:text-gray-400 placeholder:tracking-normal" />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={adminLoading || employeeId.length < 3 || pin.length < 4 || token2fa.length < 6}
                        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold text-sm rounded-2xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {adminLoading ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /><span>Verifying...</span></>
                        ) : (
                          <span>Authorize Administrator Access</span>
                        )}
                      </button>

                      <div className="text-center pt-1">
                        <Link href="/admin/login" className="text-xs font-bold text-gray-400 hover:text-blue-500 transition-colors">
                          Use dedicated Admin login page →
                        </Link>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-[10px] text-gray-400 font-medium mt-5"
        >
          By continuing, you agree to Velora's{" "}
          <a href="#" className="underline hover:text-gray-600">Terms of Service</a> and{" "}
          <a href="#" className="underline hover:text-gray-600">Privacy Policy</a>
        </motion.p>
      </div>
    </div>
  );
}
