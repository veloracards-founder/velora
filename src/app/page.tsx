"use client";

import Link from "next/link";
import { ArrowRight, Building, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center p-8 text-gray-900 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] border border-gray-100">
            <Building className="w-16 h-16 text-[#00d09c]" />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight text-gray-900">
          Ve<span className="text-[#00d09c]">lora</span>
        </h1>
        
        <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-medium">
          Fractional real estate investing — RERA-verified premium properties,
          SPV-backed security, starting at just ₹10,000.
        </p>

        <div className="flex flex-col items-center gap-8 max-w-2xl mx-auto">
          <Link href="/login" className="w-full">
            <button className="w-full py-4.5 bg-[#00d09c] hover:bg-[#00b386] text-white font-extrabold text-lg rounded-2xl shadow-lg shadow-[#00d09c]/10 hover:shadow-xl hover:shadow-[#00d09c]/15 transform hover:-translate-y-0.5 transition-all">
              Get Started — Login or Explore as Guest
            </button>
          </Link>

          <div className="grid md:grid-cols-2 gap-6 w-full">
            <Link href="/discovery" className="group">
              <div className="h-full p-8 bg-white rounded-3xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-[#00d09c]/50 transition-all text-left relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#00d09c] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <h2 className="text-2xl font-bold mb-3 flex items-center justify-between text-gray-900">
                  Discovery Baskets
                  <ArrowRight className="w-6 h-6 text-[#00d09c] opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-4 group-hover:translate-x-0 duration-300" />
                </h2>
                <p className="text-gray-500 font-medium">
                  Smallcase-inspired thematic real estate baskets. Invest instantly via our Checkout Drawer.
                </p>
              </div>
            </Link>

            <Link href="/console" className="group">
              <div className="h-full p-8 bg-white rounded-3xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-[#3b82f6]/50 transition-all text-left relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#3b82f6] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <h2 className="text-2xl font-bold mb-3 flex items-center justify-between text-gray-900">
                  Portfolio Console
                  <TrendingUp className="w-6 h-6 text-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-4 group-hover:translate-x-0 duration-300" />
                </h2>
                <p className="text-gray-500 font-medium">
                  Zerodha-inspired data-rich dashboard. Track net worth and unrealized P&L cleanly.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
