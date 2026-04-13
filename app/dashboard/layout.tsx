import { Button } from "@/components/ui/Button";
import Link from "next/link";
import React from "react";
import { Shield, Server } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[#1a1c1e] selection:bg-[var(--color-primary-container)] flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <span className="text-[var(--color-primary)]">PowerPuff</span>Medical
          </div>
          <nav className="hidden md:flex gap-8 font-medium text-sm text-gray-500">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Technology</Link>
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Clinical Trials</Link>
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Safety</Link>
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">About Us</Link>
          </nav>
          <div className="flex gap-4 items-center">
            <Button size="sm" className="h-9 px-5 bg-[#00B4D8] hover:bg-[#0096B4] shadow-md shadow-[#00B4D8]/30">Pre-order</Button>
            <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center">
              {/* ASSET PLACEHOLDER: User Avatar */}
              <img src="https://placehold.co/100x100/e0e3e5/1a1c1e?text=User" alt="User profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 relative">
        <div className="absolute top-0 right-[20%] w-96 h-96 bg-[var(--color-primary-container)] rounded-full blur-[120px] opacity-30 pointer-events-none"></div>
        <div className="relative z-10 w-full">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-[var(--color-surface)] border-t border-gray-200/60 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 pr-12">
            <h4 className="font-bold text-xl mb-4">PowerPuff Medical</h4>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Precision acoustics for advanced respiratory monitoring. Empowering patients with real-time AI clinical intelligence.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-sm text-gray-900">Platform</h5>
            <ul className="flex flex-col gap-3 text-gray-500 font-medium text-sm">
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Device Setup</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Data Privacy</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">API Access</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-sm text-gray-900">Legal</h5>
            <ul className="flex flex-col gap-3 text-gray-500 font-medium text-sm">
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Regulatory Disclosure</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-sm text-gray-900">Support</h5>
            <ul className="flex flex-col gap-3 font-medium text-sm">
              <li><Link href="#" className="text-[var(--color-primary)] font-bold">Contact Support</Link></li>
            </ul>
            <div className="mt-4 flex gap-3 text-gray-400">
               <Shield className="w-5 h-5" />
               <Server className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-200/60 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-gray-400 tracking-wider">
          <p>© 2024 POWERPUFF MEDICAL TECHNOLOGY. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>FDA CLEARED</span>
            <span>HIPAA COMPLIANT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
