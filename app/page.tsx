import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Mic, Cpu, ShieldAlert, CheckCircle2, HeartPulse, Activity } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[#1a1c1e] selection:bg-[var(--color-primary-container)]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]"></span>
            PowerPuff Medical
          </div>
          <nav className="hidden md:flex gap-8 font-medium text-sm text-gray-600">
            <Link href="#technology" className="hover:text-[var(--color-primary)] transition-colors">Technology</Link>
            <Link href="#clinical-trials" className="hover:text-[var(--color-primary)] transition-colors">Clinical Trials</Link>
            <Link href="#safety" className="hover:text-[var(--color-primary)] transition-colors">Safety</Link>
          </nav>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="secondary" size="sm">Dashboard Demo</Button>
            </Link>
            <Button size="sm">Pre-order</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pt-16 pb-32 flex flex-col gap-32">

        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8 max-w-xl">
            <Badge variant="danger" className="w-fit">FDA Clearance Pending</Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-balance leading-[1.1]">
              Predict Asthma <br/>
              <span className="text-[var(--color-primary)]">Before the Attack.</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed text-balance">
              The PowerPuff Smart Chest Patch uses medical-grade acoustic sensors and AI to detect early respiratory distress 24 hours in advance.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg">Pre-order Now</Button>
              <Button variant="glass" size="lg">View Science</Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary-container)] to-[var(--color-secondary-container)] rounded-full blur-3xl opacity-50 absolute-z-10 animate-pulse"></div>
            <Card className="relative p-2 pb-0 flex flex-col pt-8 items-center border-[6px] border-white/50 z-10 glass-panel">
              <h3 className="font-bold text-xl mb-4 text-center">PowerPuff<br/><span className="text-sm font-medium text-gray-500">SMART PATCH</span></h3>
              {/* ASSET PLACEHOLDER: 3D Render of Chest Patch */}
              <img
                src=".\3Drender.png"
                alt="3D Chest Patch Render"
                className="w-full object-cover rounded-t-2xl max-w-md mx-auto"
              />
              <Card glass className="absolute bottom-6 left-6 right-6 p-4 flex items-center justify-between mt-auto">
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Active Monitoring</p>
                  <p className="font-semibold">Respiratory Rhythm: Normal</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[var(--color-tertiary-container)] flex items-center justify-center text-[var(--color-tertiary)]">
                  <HeartPulse className="w-5 h-5" />
                </div>
              </Card>
            </Card>
          </div>
        </section>

        {/* The Precision of Acoustic AI */}
        <section id="technology" className="grid lg:grid-cols-2 gap-16 items-center pt-24 border-t border-gray-200/50">
          <Card className="p-1 glass-panel">
            {/* ASSET PLACEHOLDER: Frequency Chart Graphic */}
            <img
              src="./freqchart.png"
              alt="Acoustic AI Chart"
              className="w-full rounded-2xl"
            />
          </Card>
          <div className="flex flex-col gap-10">
            <h2 className="text-4xl font-bold tracking-tight">
              The Precision of <span className="text-[var(--color-secondary)]">Acoustic AI</span>
            </h2>
            <p className="text-lg text-gray-600 text-balance">
              Our proprietary sensors capture high-fidelity lung sounds beyond human ear capability. The PowerPuff engine analyzes wheezing patterns, cough frequency, and heart rate variability in real-time.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary-container)] text-[var(--color-secondary)] flex items-center justify-center shrink-0">
                  <Mic className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Hyper-Sensitive Mic</h4>
                  <p className="text-gray-600">Captures inaudible wheeze precursors.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-tertiary-container)] text-[var(--color-tertiary)] flex items-center justify-center shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Neural Processing</h4>
                  <p className="text-gray-600">Edge AI processing ensures instant data delivery.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Layers of Protection */}
        <section className="flex flex-col items-center text-center gap-16 pt-24 border-t border-gray-200/50">
          <div className="max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Three Layers of Protection</h2>
            <p className="text-lg text-gray-600">Engineered to seamlessly integrate into your lifestyle while providing 24/7 medical-grade vigilance.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 w-full">
            <Card glass className="p-8 text-left hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-secondary-container)] text-[var(--color-secondary)] flex items-center justify-center mb-6">
                <Mic className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Medical Mic</h3>
              <p className="text-gray-600">Soft silicone pad houses a titanium-diaphragm microphone that isolates respiratory tones from ambient city sounds.</p>
            </Card>

            <Card glass className="p-8 text-left hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[var(--color-primary-container)] rounded-full blur-2xl opacity-50"></div>
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary-container)] text-[var(--color-primary)] flex items-center justify-center mb-6 relative">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 relative">AI Analysis</h3>
              <p className="text-gray-600 relative">Trained on 500,000+ clinical hours of respiratory data to accurately smell patterns with unmatched specificity.</p>
            </Card>

            <Card glass className="p-8 text-left hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-tertiary-container)] text-[var(--color-tertiary)] flex items-center justify-center mb-6">
                <Activity className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Traffic Light</h3>
              <p className="text-gray-600">Simple visual alerts: Green (Safe), Amber (Action Required), Red (Emergency Delivery). Clear guidance when it matters.</p>
            </Card>
          </div>
        </section>

        {/* Clinical Accuracy Banner */}
        <section id="clinical-trials" className="bg-[#0b1320] text-white rounded-[2rem] lg:rounded-[3rem] p-10 lg:p-16 grid lg:grid-cols-2 gap-12 items-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[var(--color-secondary)]/20 to-transparent pointer-events-none"></div>

          <div className="flex flex-col gap-8 relative z-10">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Clinical Accuracy <br/>
              <span className="text-[var(--color-secondary)]">Exceeding Standards</span>
            </h2>
            <div className="flex gap-12">
              <div>
                <p className="text-5xl font-extrabold text-[var(--color-primary-container)] mb-2">85%+</p>
                <p className="text-gray-400 font-medium">Detection Accuracy</p>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-[var(--color-tertiary-container)] mb-2">24h</p>
                <p className="text-gray-400 font-medium">Advance Warning</p>
              </div>
            </div>
            <p className="text-lg text-gray-300 text-balance border-t border-white/10 pt-8 mt-4">
              In multicenter trials, the PowerPuff system demonstrated over 85% predictive accuracy in children and adults, reducing emergency visits significantly.
            </p>
          </div>

          <Card glass className="bg-white/10 border-white/10 p-10 relative z-10 backdrop-blur-2xl">
            <div className="w-12 h-12 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center text-[var(--color-secondary-container)] mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <p className="text-2xl font-medium leading-relaxed italic mb-6">
              &ldquo;This technology represents a paradigm shift in asthma management and out-of-hospital escalation.&rdquo;
            </p>
            <div>
              <p className="font-bold">— Dr. Elena Rodriguez</p>
              <p className="text-gray-400 text-sm">Lead Pulmonologist, Clinical Trial Hub</p>
            </div>
          </Card>
        </section>

        {/* Pre-order Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center pt-24 border-t border-gray-200/50">
          <div className="flex flex-col gap-8">
            <h2 className="text-5xl font-bold tracking-tight">
              Reserve Your <br/><span className="text-[var(--color-primary)]">Peace of Mind.</span>
            </h2>
            <p className="text-lg text-gray-600">
              Join the exclusive early-access program. Pre-order now to secure launch pricing and a lifetime subscription to our AI analysis cloud.
            </p>
            <ul className="flex flex-col gap-4 mb-4">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[var(--color-tertiary)] w-6 h-6 shrink-0" />
                <span className="font-medium text-lg">PowerPuff Chest Patch v1.0</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[var(--color-tertiary)] w-6 h-6 shrink-0" />
                <span className="font-medium text-lg">30-Day Medical Adhesive Pack</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[var(--color-tertiary)] w-6 h-6 shrink-0" />
                <span className="font-medium text-lg">Lifetime App Analysis License</span>
              </li>
            </ul>
            <div>
              <Button size="lg" className="w-full sm:w-auto">Complete Pre-order — $299</Button>
              <p className="text-sm text-gray-500 mt-3 ml-2">Ships Winter 2026. PayPal accepted.</p>
            </div>
          </div>

          <Card className="p-8 bg-white border-2 border-gray-100 flex flex-col items-center">
            <div className="w-full aspect-square bg-[#1a1c1e] rounded-[2rem] mb-8 overflow-hidden relative block">
              {/* ASSET PLACEHOLDER: Character Mascot */}
              <img
                src="product.png"
                alt="Founder Series Character Mascot"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex w-full justify-between items-end px-4">
              <div>
                <Badge variant="warning" className="mb-2">Limited Edition</Badge>
                <h3 className="text-2xl font-bold">Founder&apos;s Series</h3>
              </div>
              <div className="text-right">
                <p className="text-gray-400 line-through font-semibold text-lg">$499</p>
                <p className="text-4xl font-extrabold text-[var(--color-primary)]">$299</p>
              </div>
            </div>
          </Card>
        </section>

      </main>

      <footer className="border-t border-gray-200/50 bg-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 pr-12">
            <h4 className="font-bold text-xl mb-4">PowerPuff Medical</h4>
            <p className="text-gray-500 text-balance leading-relaxed">
              Pioneering precision medicine in respiratory diagnostics for a future where asthma attacks are a thing of the past.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-4 uppercase text-sm tracking-wider text-gray-400">Company</h5>
            <ul className="flex flex-col gap-3 text-gray-600 font-medium">
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Technology</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Clinical Trials</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Science</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 uppercase text-sm tracking-wider text-gray-400">Legal</h5>
            <ul className="flex flex-col gap-3 text-gray-600 font-medium">
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[var(--color-primary)]">Regulatory Disclosures</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-100 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} PowerPuff Medical Technology. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
