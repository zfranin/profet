"use client";

import { BarChart, Bar, Cell, AreaChart, Area, XAxis, ResponsiveContainer } from "recharts";

const OXYGEN_DATA = [
  { time: '1', value: 92 },
  { time: '2', value: 94 },
  { time: '3', value: 96 },
  { time: '4', value: 95 },
  { time: '5', value: 97 },
  { time: 'NOW', value: 98 },
  { time: '7', value: 96 },
  { time: '8', value: 95 },
  { time: '9', value: 94 },
  { time: '10', value: 94 },
  { time: '11', value: 93 },
];

const RESPIRATORY_DATA = [
  { value: 16 }, { value: 15.5 }, { value: 14 }, { value: 13.5 },
  { value: 14 }, { value: 15 }, { value: 16.5 }, { value: 17 },
  { value: 16 }, { value: 15 }, { value: 14.5 }, { value: 14 }
];

export function OxygenChart() {
  return (
    <div className="w-full" style={{ height: 144 }}>
      <ResponsiveContainer width="100%" height={144}>
        <BarChart data={OXYGEN_DATA} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} barGap={0} barCategoryGap="5%">
          <XAxis dataKey="time" hide />
          <Bar dataKey="value" radius={[2, 2, 0, 0]}>
            {OXYGEN_DATA.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.time === 'NOW' ? '#00B4D8' : '#F2F4F6'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RespiratoryChart() {
  return (
    <div className="w-full" style={{ height: 144 }}>
      <ResponsiveContainer width="100%" height={144}>
        <AreaChart data={RESPIRATORY_DATA} margin={{ top: 20, right: -10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D1237A" stopOpacity={0.15}/>
              <stop offset="100%" stopColor="#D1237A" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#D1237A" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#colorWave)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
