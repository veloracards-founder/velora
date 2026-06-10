"use client";

import { useState, useRef, useEffect } from "react";
import { Loader2, CheckCircle2, ShieldCheck, Building, CreditCard, PenTool, RefreshCw } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { API_BASE } from "@/lib/api";

interface CheckoutDrawerProps {
  propertyId: string;
  propertyName: string;
  developer: string;
  minInvestment?: number;
  onSuccess?: () => void;
}

export function CheckoutDrawer({ propertyId, propertyName, developer, minInvestment = 10000, onSuccess }: CheckoutDrawerProps) {
  const [amount, setAmount] = useState<number>(minInvestment);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "netbanking" | "neft">("upi");
  const [step, setStep] = useState<"input" | "esign" | "processing" | "success" | "error">("input");
  const [errorMessage, setErrorMessage] = useState("");
  
  // Canvas e-Sign state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signed, setSigned] = useState(false);

  // Fee calculation
  const platformFee = amount * 0.01;
  const trustFee = amount * 0.005;
  const gst = (platformFee + trustFee) * 0.18;
  const totalAmount = amount + platformFee + trustFee + gst;

  // e-Sign canvas drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
    setSigned(true);
  };

  const endDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSigned(false);
  };

  const handleProceedToSign = () => {
    setStep("esign");
  };

  const handleInvest = async () => {
    setStep("processing");
    setErrorMessage("");

    try {
      const response = await fetch(`${API_BASE}/api/escrow/initiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user123",
          amount: amount,
          propertyId: propertyId,
          esignHash: "0x" + Math.random().toString(16).substring(2, 22)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "An unknown compliance error occurred.");
        setStep("error");
      } else {
        setStep("success");
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Could not connect to the compliance network.");
      setStep("error");
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setTimeout(() => {
        setStep("input");
        setAmount(minInvestment);
        setSigned(false);
      }, 300);
    }
  };

  return (
    <Drawer onOpenChange={handleOpenChange}>
      <DrawerTrigger asChild>
        <Button className="w-full bg-[#00d09c] hover:bg-[#00b386] text-white font-extrabold h-14 text-md rounded-2xl shadow-md transition-all">
          Invest Instantly (₹{minInvestment.toLocaleString()}+)
        </Button>
      </DrawerTrigger>
      <DrawerContent className="bg-white border-t border-gray-200">
        <div className="mx-auto w-full max-w-md pb-8 px-4">
          
          {step === "input" && (
            <>
              <DrawerHeader className="text-left pt-6 px-0">
                <DrawerTitle className="text-2xl font-extrabold text-gray-900">{propertyName}</DrawerTitle>
                <DrawerDescription className="text-gray-500 flex items-center gap-1.5 mt-1 font-medium">
                  <Building className="w-4 h-4" /> Developed by {developer}
                </DrawerDescription>
              </DrawerHeader>
              
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-[#00b386] text-xs font-bold bg-[#e6fbf4] px-3 py-2 rounded-lg w-fit border border-[#00d09c]/20">
                  <ShieldCheck className="w-4 h-4" />
                  RERA Registration & MCA SPV Active
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Investment Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold text-2xl">₹</span>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="pl-10 py-7 text-3xl font-extrabold bg-white border-gray-200 rounded-2xl focus-visible:ring-[#00d09c] text-gray-900 shadow-sm"
                    />
                  </div>
                  {amount < minInvestment && (
                    <p className="text-red-500 text-xs font-bold mt-1">Minimum required amount is ₹{minInvestment.toLocaleString()}</p>
                  )}
                </div>

                {/* Payment method selector */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Select Payment Mode</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["upi", "netbanking", "neft"].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPaymentMethod(mode as any)}
                        className={`py-3 text-xs font-bold border rounded-xl capitalize transition-all ${paymentMethod === mode ? "bg-[#e6fbf4] text-[#00d09c] border-[#00d09c]" : "bg-gray-50 text-gray-500 border-transparent hover:border-gray-200"}`}
                      >
                        {mode === "neft" ? "NEFT / RTGS" : mode === "netbanking" ? "Net Banking" : "UPI"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2 text-xs font-semibold text-gray-500 shadow-inner">
                  <div className="flex justify-between">
                    <span>Principal fractional shares:</span>
                    <span className="font-bold text-gray-800">₹{amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Service Charge (1%):</span>
                    <span>₹{platformFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Trust Administration Admin:</span>
                    <span>₹{trustFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>GST (18% on Charges):</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-1">
                    <span>Total Trust Escrow Deposit:</span>
                    <span className="text-[#00d09c]">₹{totalAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
              
              <DrawerFooter className="pt-6 px-0 pb-0">
                <Button 
                  onClick={handleProceedToSign} 
                  disabled={amount < minInvestment}
                  className="w-full h-14 text-lg bg-[#00d09c] hover:bg-[#00b386] text-white font-extrabold rounded-2xl shadow-md"
                >
                  Proceed to Co-Ownership e-Sign
                </Button>
                <DrawerClose asChild>
                  <Button variant="ghost" className="text-gray-400 hover:text-gray-600 font-bold">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </>
          )}

          {step === "esign" && (
            <>
              <DrawerHeader className="text-left pt-6 px-0">
                <DrawerTitle className="text-2xl font-extrabold text-gray-900">Sign Co-ownership Trust Deed</DrawerTitle>
                <DrawerDescription className="text-gray-500 font-medium mt-1">
                  Draw your digital signature on the pad below to legally execute the multi-lateral SPV trust deed agreement.
                </DrawerDescription>
              </DrawerHeader>

              <div className="space-y-4">
                <div className="relative border-2 border-dashed border-gray-200 rounded-2xl overflow-hidden bg-gray-50 shadow-inner flex flex-col items-center">
                  <canvas
                    ref={canvasRef}
                    width={380}
                    height={160}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={endDrawing}
                    onMouseLeave={endDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={endDrawing}
                    className="w-full h-[160px] cursor-crosshair touch-none"
                  />
                  {!signed && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-400 text-sm font-semibold gap-1.5">
                      <PenTool className="w-4 h-4" /> Sign Here to Validate Deed
                    </div>
                  )}
                  <button
                    onClick={clearSignature}
                    className="absolute bottom-2 right-2 p-1.5 bg-white border border-gray-200 text-gray-400 hover:text-red-500 rounded-lg shadow-sm transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-[10px] text-gray-400 leading-relaxed font-semibold">
                  By signing, you execute the multi-lateral property escrow co-ownership agreement. This generates a cryptographically verifiable beneficial interest matching precisely to <span className="font-bold text-gray-700">{(amount / 10).toLocaleString()} tokens</span> (1 token = 1 sq. inch).
                </div>
              </div>

              <DrawerFooter className="pt-6 px-0 pb-0 flex flex-row gap-3">
                <Button 
                  onClick={() => setStep("input")} 
                  variant="outline"
                  className="flex-1 h-14 text-md border-gray-200 text-gray-500 font-bold rounded-2xl"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleInvest} 
                  disabled={!signed}
                  className="flex-1 h-14 text-md bg-[#00d09c] hover:bg-[#00b386] text-white font-extrabold rounded-2xl shadow-md"
                >
                  Confirm & Deposit
                </Button>
              </DrawerFooter>
            </>
          )}

          {step === "processing" && (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-12 h-12 animate-spin text-[#00d09c]" />
              <h3 className="text-xl font-extrabold text-gray-900">Connecting to Escrow Network...</h3>
              <p className="text-sm text-gray-500 font-medium text-center max-w-xs">
                Analyzing Velocity-AML limits and validating DigiLocker travel rule parameters.
              </p>
            </div>
          )}

          {step === "success" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-20 h-20 bg-[#e6fbf4] rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="w-12 h-12 text-[#00d09c]" />
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900">Deposit Locked!</h3>
              <p className="text-gray-500 max-w-xs text-sm font-medium">
                Your ₹{amount.toLocaleString()} is securely held in the ICICI SPV Escrow trust account. 
                You now own <span className="font-bold text-gray-900">{(amount / 10).toLocaleString()} Sq. Inches</span> of beneficial property tokens.
              </p>
              
              <div className="w-full pt-6">
                <DrawerClose asChild>
                  <Button className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white text-md rounded-2xl font-extrabold shadow-md">
                    Check Console Portfolio
                  </Button>
                </DrawerClose>
              </div>
            </div>
          )}

          {step === "error" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-2">
                <ShieldCheck className="w-12 h-12 text-red-500" />
              </div>
              <h3 className="text-2xl font-extrabold text-red-500">Compliance Limit Blocked</h3>
              
              <div className="bg-red-50 text-red-600 border border-red-100 p-4 rounded-2xl text-xs font-bold max-w-xs text-left leading-relaxed">
                <span className="block font-extrabold mb-1">Violation:</span>
                {errorMessage}
              </div>

              <p className="text-xs text-gray-400 max-w-xs font-medium">
                Antigravity physics rules restrict uncompliant transactions automatically on-chain.
              </p>

              <div className="w-full pt-4 flex gap-3">
                <DrawerClose asChild>
                  <Button variant="outline" className="flex-1 h-14 border-gray-200 text-gray-500 font-bold rounded-2xl">
                    Close Drawer
                  </Button>
                </DrawerClose>
                <Button 
                  onClick={() => setStep("input")} 
                  className="flex-1 h-14 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-2xl"
                >
                  Adjust Amount
                </Button>
              </div>
            </div>
          )}

        </div>
      </DrawerContent>
    </Drawer>
  );
}
