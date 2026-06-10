"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RoiCalculator() {
  const [entryValuation, setEntryValuation] = useState([10000]);
  const [exitValuation, setExitValuation] = useState([15000]);
  const [monthlyRental, setMonthlyRental] = useState([100]);
  const [holdingPeriod, setHoldingPeriod] = useState([60]);

  const entryVal = entryValuation?.[0] || 10000;
  const exitVal = exitValuation?.[0] || 15000;
  const rentalVal = monthlyRental?.[0] || 0;
  const periodVal = holdingPeriod?.[0] || 60;

  const totalRental = rentalVal * periodVal;
  const netProfit = (exitVal - entryVal) + totalRental;
  const roi = (netProfit / entryVal) * 100;
  
  const annualizedRoi = (Math.pow(1 + (roi / 100), 1 / (periodVal / 12)) - 1) * 100;

  return (
    <Card className="w-full bg-white border-gray-200 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex justify-between items-center text-gray-800">
          Project Returns
          <Badge className="bg-[#e6fbf4] text-[#00d09c] hover:bg-[#e6fbf4] border-none font-bold">
            {annualizedRoi.toFixed(2)}% IRR
          </Badge>
        </CardTitle>
        <CardDescription>Drag sliders to simulate yields.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <label className="text-gray-500 font-medium">Entry Investment</label>
            <span className="font-bold text-gray-800">₹{entryVal.toLocaleString()}</span>
          </div>
          <Slider 
            value={entryValuation} 
            onValueChange={(val: any) => setEntryValuation(Array.isArray(val) ? val : [val])} 
            max={100000} step={5000} min={10000}
            className="[&_[role=slider]]:border-[#00d09c] [&_[role=slider]]:bg-white [&_.bg-primary]:bg-[#00d09c]"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <label className="text-gray-500 font-medium">Exit Value</label>
            <span className="font-bold text-gray-800">₹{exitVal.toLocaleString()}</span>
          </div>
          <Slider 
            value={exitValuation} 
            onValueChange={(val: any) => setExitValuation(Array.isArray(val) ? val : [val])} 
            max={200000} step={5000} min={10000}
            className="[&_[role=slider]]:border-[#00d09c] [&_[role=slider]]:bg-white [&_.bg-primary]:bg-[#00d09c]"
          />
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <label className="text-gray-500 font-medium">Monthly Rental</label>
            <span className="font-bold text-gray-800">₹{rentalVal.toLocaleString()}</span>
          </div>
          <Slider 
            value={monthlyRental} 
            onValueChange={(val: any) => setMonthlyRental(Array.isArray(val) ? val : [val])} 
            max={2000} step={50} min={0}
            className="[&_[role=slider]]:border-[#00d09c] [&_[role=slider]]:bg-white [&_.bg-primary]:bg-[#00d09c]"
          />
        </div>

        <div className="pt-4 grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-500 font-medium mb-1">Total Rentals</p>
            <p className="font-bold text-gray-800">₹{totalRental.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-500 font-medium mb-1">Appreciation</p>
            <p className="font-bold text-gray-800">₹{(exitVal - entryVal).toLocaleString()}</p>
          </div>
          <div className="col-span-2 bg-[#f0fdf9] p-4 rounded-xl border border-[#00d09c]/20">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-[#00b386]">Net Profit</span>
              <span className="text-2xl font-bold text-[#00d09c]">₹{netProfit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Dynamic ROI Math Formula Rendering */}
        <div className="pt-4 border-t border-gray-100 mt-2 text-left">
          <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-2">Platform Returns Formula</p>
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-center font-mono text-xs text-gray-600 border border-gray-100 shadow-inner">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">ROI =</span>
              <div className="flex flex-col items-center">
                <span className="pb-1 border-b border-gray-400 px-2 text-center text-[10px] font-bold">
                  (Valuation<sub>exit</sub> - Valuation<sub>entry</sub>) + &Sigma; Rental<sub>monthly</sub>
                </span>
                <span className="pt-1 text-[10px] font-bold">
                  Valuation<sub>entry</sub>
                </span>
              </div>
              <span className="font-bold text-gray-900">x 100</span>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
