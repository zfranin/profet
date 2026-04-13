"use client";

import dynamic from "next/dynamic";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Bluetooth, Battery, CheckCircle2, ShieldAlert, Phone, PlusSquare, RotateCw, Activity } from "lucide-react";

const OxygenChart = dynamic(
  () => import("@/components/dashboard/Charts").then((mod) => mod.OxygenChart),
  { ssr: false, loading: () => <div style={{ height: 144 }} className="w-full bg-gray-50 rounded-xl animate-pulse" /> }
);

const RespiratoryChart = dynamic(
  () => import("@/components/dashboard/Charts").then((mod) => mod.RespiratoryChart),
  { ssr: false, loading: () => <div style={{ height: 144 }} className="w-full bg-gray-50 rounded-xl animate-pulse" /> }
);

export default function DashboardOverview() {
  return (
    <div className="flex flex-col gap-6">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <p className="text-xs font-bold text-[#006B8F] tracking-widest uppercase mb-2">Live Monitoring Dashboard</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Hello, Sarah.</h1>
          <p className="text-gray-500 font-medium">Your respiratory patch is currently synchronizing.</p>
        </div>
        <div className="flex bg-gray-50 rounded-full px-4 py-2 gap-4 text-sm font-bold shadow-sm">
          <div className="flex items-center gap-2 border-r border-gray-200 pr-4">
            <Battery className="w-5 h-5 text-green-500" />
            88%
          </div>
          <div className="flex items-center gap-2 text-[#006B8F]">
            <Bluetooth className="w-5 h-5" />
            Connected
          </div>
        </div>
      </div>

      {/* Metrics Row 1 */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* System Status Container */}
        <Card className="p-8 flex flex-col items-center bg-white">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">System Status</p>
          <div className="relative mb-8">
            <div className="w-40 h-40 rounded-full border-2 border-dashed border-green-200 absolute -inset-4 animate-[spin_10s_linear_infinite]"></div>
            <div className="w-32 h-32 rounded-full bg-green-500 shadow-xl shadow-green-500/40 flex flex-col items-center justify-center text-white relative z-10 hover:bg-green-600 transition-colors cursor-pointer">
              <CheckCircle2 className="w-8 h-8 mb-1" />
              <span className="font-bold tracking-widest">STABLE</span>
            </div>
            <div className="absolute inset-0 bg-green-400 blur-2xl opacity-20 rounded-full z-0"></div>
          </div>
          <div className="text-center">
            <p className="font-bold text-lg text-gray-900 mb-1">Normal Breathing Pattern</p>
            <p className="text-xs text-gray-400 font-medium tracking-wide">Last analysis: 2 minutes ago</p>
          </div>
        </Card>

        {/* Oxygen Saturation Container */}
        <Card className="p-8 bg-white relative flex flex-col">
          <div className="flex justify-between items-start mb-6 w-full">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Oxygen Saturation</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">98</span>
                <span className="text-xl font-bold text-gray-400">%</span>
              </div>
            </div>
            <Badge variant="safe" className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5">OPTIMAL</Badge>
          </div>
          <div className="w-full mt-8">
            <OxygenChart />
          </div>
          <div className="flex justify-between w-full mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>08:00</span>
            <span>NOW</span>
          </div>
        </Card>

        {/* Respiratory Rate Container */}
        <Card className="p-8 bg-white relative flex flex-col">
          <div className="flex justify-between items-start mb-6 w-full">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Respiratory Rate</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black">14</span>
                <span className="text-xl font-bold text-gray-400 uppercase">BPM</span>
              </div>
            </div>
            <Badge variant="info" className="bg-pink-50 text-pink-700 text-[10px] px-2 py-0.5">NORMAL</Badge>
          </div>
          <div className="w-full mt-8">
            <RespiratoryChart />
          </div>
          <div className="mt-4 pt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest w-full">
            HISTORICAL AVG: 16 BPM
          </div>
        </Card>

      </div>

      {/* Row 2 */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Col: Logs */}
        <Card className="lg:col-span-2 p-0 bg-white">
          <div className="p-8 flex justify-between items-center">
            <h3 className="font-bold text-xl tracking-tight">AI Acoustic Intelligence Log</h3>
            <a href="#" className="text-xs font-bold text-[#006B8F] uppercase tracking-widest hover:underline">Download PDF</a>
          </div>
          <div className="flex flex-col px-4 pb-4 w-full h-full">

            {/* Log Item 1 */}
            <div className="flex items-start md:items-center justify-between p-4 px-6 hover:bg-gray-50 transition-colors group">
              <div className="flex items-start md:items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Normal Breath Sounds</h4>
                  <p className="text-sm text-gray-500 font-medium hidden md:block">System identified rhythmic inhalation and exhalation without stridor.</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-gray-400 tracking-wider mb-1">10:42 AM</p>
                <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 uppercase tracking-widest justify-end">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  LIVE
                </span>
              </div>
            </div>

            {/* Log Item 2 */}
            <div className="flex items-start md:items-center justify-between p-4 px-6 hover:bg-gray-50 transition-colors group">
              <div className="flex items-start md:items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Minor Wheeze Detected</h4>
                  <p className="text-sm text-gray-500 font-medium hidden md:block">Expiratory high-pitch sound detected. Frequency matches mild airway constriction.</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-gray-400 tracking-wider mb-1">09:15 AM</p>
                <span className="inline-block bg-pink-50 text-pink-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest">
                  REVIEW SENT
                </span>
              </div>
            </div>

            {/* Log Item 3 */}
            <div className="flex items-start md:items-center justify-between p-4 px-6 hover:bg-gray-50 transition-colors group">
              <div className="flex items-start md:items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Sleep Pattern Logged</h4>
                  <p className="text-sm text-gray-500 font-medium hidden md:block">Restful sleep period with minimal nocturnal coughing events.</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-gray-400 tracking-wider">01:00 AM - 07:00 AM</p>
              </div>
            </div>

          </div>
        </Card>

        {/* Right Col: Cards */}
        <div className="flex flex-col gap-6">
          
          {/* Device Card */}
          <Card className="p-8 bg-gradient-to-br from-[#00A6D6] to-[#008CC4] text-white shadow-xl shadow-[#00A6D6]/20 relative overflow-hidden flex flex-col justify-between h-full min-h-[280px]">
            <PlusSquare className="absolute -right-4 -top-4 w-32 h-32 opacity-10 text-white" />
            <div>
              <h3 className="font-bold text-2xl mb-6 tracking-tight relative z-10">PP-Medical Patch v2.0</h3>
              <ul className="flex flex-col gap-4 text-sm font-medium relative z-10 mb-8">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full"></span>
                  Skin adhesion quality: Excellent
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
                  Firmware: v2.4.1 (Latest)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full"></span>
                  Last calibrated: Yesterday
                </li>
              </ul>
            </div>
            
            <button className="relative z-10 w-full py-4 bg-white text-[#006B8F] text-sm font-bold uppercase tracking-widest rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
              <RotateCw className="w-4 h-4" /> Recalibrate Device
            </button>
          </Card>

          {/* Emergency Contact */}
          <Card className="p-6 bg-pink-50/50 flex flex-col justify-center">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Emergency Contact</h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm shrink-0 bg-gray-200">
                  {/* ASSET PLACEHOLDER: Doctor Profile Photo */}
                  <img src="https://placehold.co/100x100/e0e3e5/1a1c1e?text=Doc" alt="Dr. Aris Thorne" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Dr. Aris Thorne</p>
                  <p className="text-xs font-semibold text-gray-500">Primary Pulmonologist</p>
                </div>
              </div>
              <button className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center hover:bg-[#b81d68] transition-colors shadow-lg shadow-[var(--color-primary)]/20 shrink-0">
                <Phone className="w-5 h-5 fill-white" />
              </button>
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
}
