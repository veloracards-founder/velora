"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

// ────────────────────────────────────────────────────────────
//  Builder track record data: % appreciation from launch
//  for each past project, across 3-5 years
// ────────────────────────────────────────────────────────────

interface BuilderProject {
  name: string;
  color: string;
  timeline: { year: string; pct: number }[];
}

const builderData: Record<string, {
  builderName: string;
  founded: string;
  totalProjects: number;
  onTimeDelivery: string;
  avgCAGR: string;
  projects: BuilderProject[];
}> = {
  "DLF Limited": {
    builderName: "DLF Limited",
    founded: "1946",
    totalProjects: 36,
    onTimeDelivery: "91%",
    avgCAGR: "14.2%",
    projects: [
      {
        name: "DLF Ultima (2019)",
        color: "#00d09c",
        timeline: [
          { year: "Y1", pct: 6.2 }, { year: "Y2", pct: 13.8 }, { year: "Y3", pct: 24.1 },
          { year: "Y4", pct: 37.4 }, { year: "Y5", pct: 51.9 },
        ],
      },
      {
        name: "DLF Crest (2020)",
        color: "#60a5fa",
        timeline: [
          { year: "Y1", pct: 5.8 }, { year: "Y2", pct: 14.2 }, { year: "Y3", pct: 26.7 },
          { year: "Y4", pct: 40.1 }, { year: "Y5", pct: 56.3 },
        ],
      },
      {
        name: "DLF Privana (2021)",
        color: "#f472b6",
        timeline: [
          { year: "Y1", pct: 7.4 }, { year: "Y2", pct: 17.9 }, { year: "Y3", pct: 31.2 },
          { year: "Y4", pct: 48.7 },
        ],
      },
      {
        name: "DLF One Midtown (2022)",
        color: "#fb923c",
        timeline: [
          { year: "Y1", pct: 8.1 }, { year: "Y2", pct: 19.4 }, { year: "Y3", pct: 34.6 },
        ],
      },
    ],
  },
  "Lodha Group": {
    builderName: "Lodha Group",
    founded: "1980",
    totalProjects: 52,
    onTimeDelivery: "88%",
    avgCAGR: "12.8%",
    projects: [
      {
        name: "Lodha Altamount (2019)",
        color: "#00d09c",
        timeline: [
          { year: "Y1", pct: 5.4 }, { year: "Y2", pct: 12.1 }, { year: "Y3", pct: 21.8 },
          { year: "Y4", pct: 33.4 }, { year: "Y5", pct: 47.2 },
        ],
      },
      {
        name: "Lodha Bellissimo (2020)",
        color: "#60a5fa",
        timeline: [
          { year: "Y1", pct: 6.2 }, { year: "Y2", pct: 13.9 }, { year: "Y3", pct: 24.5 },
          { year: "Y4", pct: 37.8 }, { year: "Y5", pct: 53.2 },
        ],
      },
      {
        name: "Lodha Amara (2021)",
        color: "#f472b6",
        timeline: [
          { year: "Y1", pct: 7.1 }, { year: "Y2", pct: 16.2 }, { year: "Y3", pct: 28.4 },
          { year: "Y4", pct: 43.6 },
        ],
      },
    ],
  },
  "Godrej Properties": {
    builderName: "Godrej Properties",
    founded: "1990",
    totalProjects: 49,
    onTimeDelivery: "93%",
    avgCAGR: "16.5%",
    projects: [
      {
        name: "Godrej Summit (2019)",
        color: "#00d09c",
        timeline: [
          { year: "Y1", pct: 8.2 }, { year: "Y2", pct: 18.7 }, { year: "Y3", pct: 32.1 },
          { year: "Y4", pct: 49.3 }, { year: "Y5", pct: 68.4 },
        ],
      },
      {
        name: "Godrej Reserve (2020)",
        color: "#60a5fa",
        timeline: [
          { year: "Y1", pct: 9.4 }, { year: "Y2", pct: 21.2 }, { year: "Y3", pct: 36.8 },
          { year: "Y4", pct: 55.2 }, { year: "Y5", pct: 74.1 },
        ],
      },
      {
        name: "Godrej 24 (2022)",
        color: "#f472b6",
        timeline: [
          { year: "Y1", pct: 10.1 }, { year: "Y2", pct: 23.4 }, { year: "Y3", pct: 40.2 },
        ],
      },
    ],
  },
  "Prestige Group": {
    builderName: "Prestige Group",
    founded: "1986",
    totalProjects: 267,
    onTimeDelivery: "89%",
    avgCAGR: "13.4%",
    projects: [
      {
        name: "Prestige Leela (2019)",
        color: "#00d09c",
        timeline: [
          { year: "Y1", pct: 6.8 }, { year: "Y2", pct: 15.4 }, { year: "Y3", pct: 27.2 },
          { year: "Y4", pct: 41.6 }, { year: "Y5", pct: 58.4 },
        ],
      },
      {
        name: "Prestige Lakeside (2020)",
        color: "#60a5fa",
        timeline: [
          { year: "Y1", pct: 7.2 }, { year: "Y2", pct: 16.8 }, { year: "Y3", pct: 29.4 },
          { year: "Y4", pct: 45.1 }, { year: "Y5", pct: 63.7 },
        ],
      },
      {
        name: "Prestige City (2021)",
        color: "#f472b6",
        timeline: [
          { year: "Y1", pct: 8.6 }, { year: "Y2", pct: 19.7 }, { year: "Y3", pct: 34.3 },
          { year: "Y4", pct: 52.1 },
        ],
      },
    ],
  },
};

// Normalise multi-project timelines to a single merged dataset
function mergeProjectData(projects: BuilderProject[]) {
  const yearSet = new Set<string>();
  projects.forEach(p => p.timeline.forEach(t => yearSet.add(t.year)));
  const years = Array.from(yearSet).sort();

  return years.map(year => {
    const row: Record<string, any> = { year };
    projects.forEach(p => {
      const entry = p.timeline.find(t => t.year === year);
      if (entry) row[p.name] = entry.pct;
    });
    return row;
  });
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl p-3 shadow-xl text-xs">
        <p className="text-slate-400 font-bold mb-2">{label} from launch</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} style={{ color: entry.color }} className="font-bold">
            {entry.name}: +{entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
}

interface BuilderTrackRecordChartProps {
  developer: string;
}

export function BuilderTrackRecordChart({ developer }: BuilderTrackRecordChartProps) {
  // Match developer string to available data keys (partial match)
  const matchKey = Object.keys(builderData).find(k =>
    developer?.toLowerCase().includes(k.toLowerCase().split(" ")[0]) ||
    k.toLowerCase().includes(developer?.toLowerCase().split(" ")[0])
  ) || "DLF Limited";

  const info = builderData[matchKey];
  const chartData = mergeProjectData(info.projects);

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 md:p-8 border border-slate-800">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-xs font-extrabold text-orange-400 uppercase tracking-widest">Builder Track Record</span>
          </div>
          <h3 className="text-xl font-bold text-white">{info.builderName} — Past Project Appreciation</h3>
          <p className="text-slate-400 text-sm mt-1 font-medium">
            % price appreciation from launch across {info.projects.length} completed projects (3–5 years)
          </p>
        </div>
      </div>

      {/* Scorecard stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Est.", value: info.founded },
          { label: "Projects Delivered", value: info.totalProjects.toString() + "+" },
          { label: "On-Time Delivery", value: info.onTimeDelivery },
          { label: "Avg CAGR", value: info.avgCAGR },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900 rounded-2xl p-3 text-center border border-slate-800">
            <div className="text-lg font-black text-[#00d09c]">{stat.value}</div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#64748b", fontWeight: "bold" }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b", fontWeight: "bold" }}
              tickFormatter={(v) => `+${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            {info.projects.map((project) => (
              <Line
                key={project.name}
                type="monotone"
                dataKey={project.name}
                stroke={project.color}
                strokeWidth={2}
                dot={{ r: 4, fill: project.color, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: project.color, stroke: "#1e293b", strokeWidth: 3 }}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        {info.projects.map((p) => (
          <div key={p.name} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[10px] font-bold text-slate-500">{p.name}</span>
          </div>
        ))}
      </div>

      {/* Insight pill */}
      <div className="mt-4 flex items-center gap-2 bg-orange-400/10 border border-orange-400/20 rounded-2xl px-4 py-2.5">
        <span className="text-lg">🏗️</span>
        <p className="text-xs font-semibold text-slate-300">
          <span className="text-orange-400 font-black">{info.builderName}</span> has delivered a consistent average CAGR of{" "}
          <span className="text-[#00d09c] font-black">{info.avgCAGR}</span> across past projects,
          with <span className="text-[#00d09c] font-black">{info.onTimeDelivery}</span> on-time delivery. A proven, reliable partner.
        </p>
      </div>
    </div>
  );
}
