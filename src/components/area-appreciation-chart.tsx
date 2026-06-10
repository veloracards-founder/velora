"use client";

import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from "recharts";

// ────────────────────────────────────────────────────────────
//  Mock data: price per sqft of comparable nearby projects
//  by property ID over 36 months (quarterly snapshots)
// ────────────────────────────────────────────────────────────
const nearbyData: Record<string, { quarter: string; avgPrice: number; thisProject: number; event?: string }[]> = {
  "dlf-camellias": [
    { quarter: "Q1'22", avgPrice: 14200, thisProject: 14800 },
    { quarter: "Q2'22", avgPrice: 14500, thisProject: 15200 },
    { quarter: "Q3'22", avgPrice: 14800, thisProject: 15600 },
    { quarter: "Q4'22", avgPrice: 15100, thisProject: 16000, event: "Metro Phase-4 Launch" },
    { quarter: "Q1'23", avgPrice: 15600, thisProject: 16500 },
    { quarter: "Q2'23", avgPrice: 16200, thisProject: 17200 },
    { quarter: "Q3'23", avgPrice: 16900, thisProject: 18000 },
    { quarter: "Q4'23", avgPrice: 17600, thisProject: 18900, event: "DDA Land Auction" },
    { quarter: "Q1'24", avgPrice: 18100, thisProject: 19400 },
    { quarter: "Q2'24", avgPrice: 18800, thisProject: 20200 },
    { quarter: "Q3'24", avgPrice: 19200, thisProject: 20800 },
    { quarter: "Q4'24", avgPrice: 19900, thisProject: 21500, event: "RERA Revision" },
  ],
  "lodha-park": [
    { quarter: "Q1'22", avgPrice: 32000, thisProject: 34000 },
    { quarter: "Q2'22", avgPrice: 32500, thisProject: 34800 },
    { quarter: "Q3'22", avgPrice: 33200, thisProject: 35600 },
    { quarter: "Q4'22", avgPrice: 34000, thisProject: 36400, event: "Bandra-Worli Link Upgrade" },
    { quarter: "Q1'23", avgPrice: 35000, thisProject: 37500 },
    { quarter: "Q2'23", avgPrice: 36200, thisProject: 38800 },
    { quarter: "Q3'23", avgPrice: 37400, thisProject: 40200 },
    { quarter: "Q4'23", avgPrice: 38500, thisProject: 41600, event: "Maharashtra Budget" },
    { quarter: "Q1'24", avgPrice: 39400, thisProject: 42800 },
    { quarter: "Q2'24", avgPrice: 40200, thisProject: 43900 },
    { quarter: "Q3'24", avgPrice: 41000, thisProject: 45000 },
    { quarter: "Q4'24", avgPrice: 42000, thisProject: 46200, event: "Metro Line 3 Ops" },
  ],
  "godrej-woods": [
    { quarter: "Q1'22", avgPrice: 7200, thisProject: 7500 },
    { quarter: "Q2'22", avgPrice: 7500, thisProject: 7900 },
    { quarter: "Q3'22", avgPrice: 7900, thisProject: 8400 },
    { quarter: "Q4'22", avgPrice: 8400, thisProject: 9000, event: "Noida Expressway Expansion" },
    { quarter: "Q1'23", avgPrice: 9000, thisProject: 9800 },
    { quarter: "Q2'23", avgPrice: 9600, thisProject: 10600 },
    { quarter: "Q3'23", avgPrice: 10200, thisProject: 11400 },
    { quarter: "Q4'23", avgPrice: 10700, thisProject: 12100, event: "IT Park Inauguration" },
    { quarter: "Q1'24", avgPrice: 11200, thisProject: 12800 },
    { quarter: "Q2'24", avgPrice: 11800, thisProject: 13600 },
    { quarter: "Q3'24", avgPrice: 12300, thisProject: 14400 },
    { quarter: "Q4'24", avgPrice: 12900, thisProject: 15200, event: "Aqua Line Extension" },
  ],
  "prestige-golfshire": [
    { quarter: "Q1'22", avgPrice: 11000, thisProject: 12000 },
    { quarter: "Q2'22", avgPrice: 11400, thisProject: 12500 },
    { quarter: "Q3'22", avgPrice: 11900, thisProject: 13100 },
    { quarter: "Q4'22", avgPrice: 12500, thisProject: 13800, event: "Nandi Hill Tourism Push" },
    { quarter: "Q1'23", avgPrice: 13100, thisProject: 14500 },
    { quarter: "Q2'23", avgPrice: 13700, thisProject: 15200 },
    { quarter: "Q3'23", avgPrice: 14200, thisProject: 15900 },
    { quarter: "Q4'23", avgPrice: 14900, thisProject: 16700, event: "Golf Course Completion" },
    { quarter: "Q1'24", avgPrice: 15500, thisProject: 17400 },
    { quarter: "Q2'24", avgPrice: 16100, thisProject: 18100 },
    { quarter: "Q3'24", avgPrice: 16600, thisProject: 18800 },
    { quarter: "Q4'24", avgPrice: 17200, thisProject: 19600, event: "KIA Proximity Effect" },
  ],
};

// Default fallback data
const defaultNearbyData = nearbyData["dlf-camellias"];

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-3 shadow-xl text-xs">
        <p className="text-slate-400 font-bold mb-2">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-bold">
            {entry.name}: ₹{entry.value.toLocaleString()}/sqft
          </p>
        ))}
      </div>
    );
  }
  return null;
}

interface AreaAppreciationChartProps {
  propertyId: string;
  location: string;
}

export function AreaAppreciationChart({ propertyId, location }: AreaAppreciationChartProps) {
  const data = nearbyData[propertyId] || defaultNearbyData;
  const eventQuarters = data.filter(d => d.event);

  const firstPrice = data[0]?.avgPrice || 1;
  const lastPrice = data[data.length - 1]?.avgPrice || 1;
  const areaGrowth = (((lastPrice - firstPrice) / firstPrice) * 100).toFixed(1);

  const thisFirst = data[0]?.thisProject || 1;
  const thisLast = data[data.length - 1]?.thisProject || 1;
  const thisGrowth = (((thisLast - thisFirst) / thisFirst) * 100).toFixed(1);

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 md:p-8 border border-slate-800">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#00d09c] animate-pulse" />
            <span className="text-xs font-extrabold text-[#00d09c] uppercase tracking-widest">Area Intelligence</span>
          </div>
          <h3 className="text-xl font-bold text-white">Nearby Project Price Appreciation</h3>
          <p className="text-slate-400 text-sm mt-1 font-medium">
            How comparable properties in <span className="text-slate-300 font-bold">{location?.split(",")[0]}</span> have grown over 3 years
          </p>
        </div>
        <div className="flex gap-4 flex-shrink-0">
          <div className="text-center">
            <div className="text-2xl font-black text-[#00d09c]">+{thisGrowth}%</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">This Project</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-blue-400">+{areaGrowth}%</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Area Avg</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-[#00d09c] rounded" />
          <span className="text-[10px] font-bold text-slate-400">This Project</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-blue-400 rounded" />
          <span className="text-[10px] font-bold text-slate-400">Area Average</span>
        </div>
        {eventQuarters.length > 0 && (
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 border-t-2 border-dashed border-yellow-400/60 rounded" />
            <span className="text-[10px] font-bold text-slate-400">Key Event</span>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
            <defs>
              <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d09c" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#00d09c" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis
              dataKey="quarter"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b", fontWeight: "bold" }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b", fontWeight: "bold" }}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            {eventQuarters.map((eq) => (
              <ReferenceLine
                key={eq.quarter}
                x={eq.quarter}
                stroke="#fbbf24"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
                label={{ value: eq.event, position: "top", fill: "#fbbf24", fontSize: 9, fontWeight: "bold" }}
              />
            ))}
            <Area
              type="monotone"
              dataKey="avgPrice"
              name="Area Avg"
              stroke="#60a5fa"
              strokeWidth={2}
              fill="url(#blueGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#60a5fa", strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="thisProject"
              name="This Project"
              stroke="#00d09c"
              strokeWidth={2.5}
              fill="url(#greenGrad)"
              dot={false}
              activeDot={{ r: 5, fill: "#00d09c", strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Insight pill */}
      <div className="mt-4 flex items-center gap-2 bg-[#00d09c]/10 border border-[#00d09c]/20 rounded-2xl px-4 py-2.5">
        <span className="text-lg">📈</span>
        <p className="text-xs font-semibold text-slate-300">
          This project has outperformed the surrounding area by{" "}
          <span className="text-[#00d09c] font-black">{(parseFloat(thisGrowth) - parseFloat(areaGrowth)).toFixed(1)}%</span>{" "}
          over the last 3 years — a consistent premium location performer.
        </p>
      </div>
    </div>
  );
}
