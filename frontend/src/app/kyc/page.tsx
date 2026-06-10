"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, UserCheck, FileText, Camera, CreditCard, Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { API_BASE } from "@/lib/api";

export default function KycPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<"digilocker" | "facematch" | "pennydrop" | "success">("digilocker");
  const [loading, setLoading] = useState(false);

  // Form states
  const [pan, setPan] = useState("ABCDE1234F");
  const [aadhaar, setAadhaar] = useState("123456789012");
  const [bankAcc, setBankAcc] = useState("999912345678");
  const [ifsc, setIfsc] = useState("ICIC0000001");

  // Face scanning states
  const [scanning, setScanning] = useState(false);
  const [faceMatched, setFaceMatched] = useState(false);

  const startDigiLockerFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate DigiLocker API delay
    setTimeout(() => {
      setLoading(false);
      setCurrentStep("facematch");
    }, 2000);
  };

  const startFaceScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setFaceMatched(true);
      setTimeout(() => {
        setCurrentStep("pennydrop");
      }, 1500);
    }, 2500);
  };

  const verifyBankPennyDrop = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Call the API to sync with backend db
    try {
      const response = await fetch(`${API_BASE}/api/users/user123/kyc`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pan,
          aadhaar,
          faceMatchScore: 0.98
        })
      });
      const data = await response.json();
      console.log("KYC backend sync:", data);
    } catch (err) {
      console.error("Failed to sync KYC details with backend API:", err);
    }

    setTimeout(() => {
      setLoading(false);
      setCurrentStep("success");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6 text-gray-900 font-sans">
      <div className="w-full max-w-lg bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.03)] relative overflow-hidden">
        {/* Top Header Step indicator */}
        <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#e6fbf4] rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#00d09c]" />
            </div>
            <span className="font-extrabold text-lg">Velora Compliance</span>
          </div>
          <div className="flex gap-1.5">
            <div className={`w-6 h-1.5 rounded-full ${currentStep === "digilocker" ? "bg-blue-500" : "bg-gray-100"}`} />
            <div className={`w-6 h-1.5 rounded-full ${currentStep === "facematch" ? "bg-blue-500" : "bg-gray-100"}`} />
            <div className={`w-6 h-1.5 rounded-full ${currentStep === "pennydrop" ? "bg-blue-500" : "bg-gray-100"}`} />
            <div className={`w-6 h-1.5 rounded-full ${currentStep === "success" ? "bg-[#00d09c]" : "bg-gray-100"}`} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {currentStep === "digilocker" && (
            <motion.div
              key="digilocker"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-2">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    <FileText className="w-8 h-8" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Step 1: DigiLocker Document Fetch</h2>
                <p className="text-sm text-gray-500 mt-1 font-medium">Verify your PAN & Aadhaar details automatically via your government DigiLocker portal.</p>
              </div>

              <form onSubmit={startDigiLockerFetch} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Permanent Account Number (PAN)</label>
                  <Input 
                    type="text" 
                    value={pan}
                    onChange={(e) => setPan(e.target.value.toUpperCase())}
                    placeholder="Enter PAN Number"
                    maxLength={10}
                    className="h-12 text-md font-bold uppercase tracking-wider bg-gray-50 focus-visible:ring-blue-500 focus-visible:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Aadhaar Card Number</label>
                  <Input 
                    type="text" 
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 12-digit Aadhaar"
                    maxLength={12}
                    className="h-12 text-md font-bold tracking-widest bg-gray-50 focus-visible:ring-blue-500 focus-visible:bg-white"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={loading || pan.length < 10 || aadhaar.length < 12}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl mt-6 transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Connecting to DigiLocker API...
                    </>
                  ) : (
                    <>
                      Fetch Verified Identity Docs
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          )}

          {currentStep === "facematch" && (
            <motion.div
              key="facematch"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 text-center"
            >
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                    <Camera className="w-8 h-8" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Step 2: Biometric Liveness</h2>
                <p className="text-sm text-gray-500 mt-1 font-medium">Verify your face matches the fetched Aadhaar photo.</p>
              </div>

              {/* Camera oval overlay view */}
              <div className="flex justify-center py-4">
                <div className="relative w-48 h-60 bg-gray-900 rounded-[6rem] border-4 border-gray-100 shadow-inner overflow-hidden flex items-center justify-center">
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  {scanning && (
                    <motion.div 
                      className="absolute inset-x-0 h-1 bg-[#00d09c] shadow-[0_0_8px_#00d09c]"
                      animate={{ y: [-100, 100, -100] }}
                      transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}

                  {faceMatched ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5 }} 
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-[#e6fbf4]/90 flex flex-col items-center justify-center"
                    >
                      <CheckCircle2 className="w-16 h-16 text-[#00d09c] mb-2" />
                      <span className="text-[#00d09c] font-bold text-sm">Face Match: 98%</span>
                    </motion.div>
                  ) : (
                    <div className="text-center text-gray-400 space-y-2 z-10 px-4">
                      <Camera className="w-8 h-8 mx-auto animate-pulse" />
                      <span className="text-xs font-semibold block">Position Face within Oval</span>
                    </div>
                  )}
                </div>
              </div>

              {!scanning && !faceMatched && (
                <Button 
                  onClick={startFaceScan}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all"
                >
                  Start Live Face Scan
                </Button>
              )}

              {scanning && (
                <div className="text-sm font-bold text-[#00d09c] animate-pulse">
                  Analyzing facial geometry and liveness triggers...
                </div>
              )}
            </motion.div>
          )}

          {currentStep === "pennydrop" && (
            <motion.div
              key="pennydrop"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-2">
                  <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
                    <CreditCard className="w-8 h-8" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Step 3: Bank Validation</h2>
                <p className="text-sm text-gray-500 mt-1 font-medium">Verify your bank account instantly via a micro ₹1 deposit (penny-drop validation).</p>
              </div>

              <form onSubmit={verifyBankPennyDrop} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Bank Account Number</label>
                  <Input 
                    type="text" 
                    value={bankAcc}
                    onChange={(e) => setBankAcc(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter Account Number"
                    maxLength={16}
                    className="h-12 text-md font-bold tracking-wider bg-gray-50 focus-visible:ring-orange-500 focus-visible:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">IFSC Code</label>
                  <Input 
                    type="text" 
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                    placeholder="Enter IFSC (e.g. ICIC0000001)"
                    maxLength={11}
                    className="h-12 text-md font-bold uppercase tracking-wider bg-gray-50 focus-visible:ring-orange-500 focus-visible:bg-white"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={loading || bankAcc.length < 8 || ifsc.length < 11}
                  className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl mt-6 transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Initiating ICICI Penny-Drop...
                    </>
                  ) : (
                    <>
                      Verify Account & Complete KYC
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          )}

          {currentStep === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 text-center py-6"
            >
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-[#e6fbf4] rounded-full flex items-center justify-center">
                  <UserCheck className="w-12 h-12 text-[#00d09c]" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold text-[#00d09c]">KYC Whitelisted!</h2>
                <p className="text-sm text-gray-500 max-w-sm mx-auto font-medium">
                  Identity matching completed successfully. Your beneficial ownership transactions are now FATF-compliant with the ZK-identity proof registered.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2 text-left font-mono text-xs text-gray-500">
                <div><span className="font-bold text-gray-700">PAN Verification:</span> ABCDE1234F (MCA Verified)</div>
                <div><span className="font-bold text-gray-700">Aadhaar Vault ID:</span> verified_digilocker_vault</div>
                <div><span className="font-bold text-gray-700">DigiLocker ZK-Hash:</span> 0x5f9a7d3b2c1e6a9f8e7d...</div>
                <div><span className="font-bold text-gray-700">ICICI Escrow Status:</span> Whitelisted</div>
              </div>

              <Button 
                onClick={() => router.push("/discovery")}
                className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg rounded-xl transition-all shadow-md"
              >
                Go to Discovery Baskets
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
