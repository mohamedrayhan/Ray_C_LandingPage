"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Terminal, Shield, Sparkles, Volume2, 
  Search, FileText, Play, Check, 
  Layers, HardDrive, Cpu, Camera,
  Mail, Code, Calendar, Globe, ClipboardList,
  Building2, Users, FileCheck, HelpCircle
} from "lucide-react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { BentoCard } from "@/components/ui/BentoCard";
import { StatCard } from "@/components/ui/StatCard";
import { PricingCard } from "@/components/ui/PricingCard";
import { FAQItem } from "@/components/ui/FAQItem";
import { GridPattern } from "@/components/ui/GridPattern";
import { GradientOrb } from "@/components/ui/GradientOrb";
import { MouseGlow } from "@/components/ui/MouseGlow";
import { FloatingParticles } from "@/components/ui/FloatingParticles";

export default function Home() {
  const [activeShowcaseTab, setActiveShowcaseTab] = useState<string>("survey");

  const showcaseTabs = [
    { id: "survey", label: "Site Surveys", title: "CCTV Inspection Checklists", desc: "Log camera counts, NVR locations, and cabling distances directly from client sites.", icon: ClipboardList },
    { id: "proposal", label: "Proposals Builder", title: "GST-Compliant Estimates", desc: "Automatically draft quotes, calculate 18% GST (CGST/SGST), and monitor profit margins.", icon: FileText },
    { id: "dispatch", label: "Project Execution", title: "Technician Dispatching", desc: "Assign service engineers, track standard CCTV installation checklists, and update dispatches.", icon: Terminal },
    { id: "handover", label: "Handover Signoffs", title: "Digital Certificates", desc: "Generate handover certs, capture customer signatures, and record feedback.", icon: FileCheck }
  ];

  return (
    <main className="relative bg-background min-h-screen">
      {/* Global Background Decorations */}
      <MouseGlow />
      <GridPattern />
      <FloatingParticles />
      <GradientOrb size="w-[45rem] h-[45rem]" color="from-purple-500/10 via-indigo-500/5 to-transparent" className="top-10 left-10" />
      <GradientOrb size="w-[35rem] h-[35rem]" color="from-purple-500/5 via-pink-500/5 to-transparent" className="top-[120rem] right-10" />
      <GradientOrb size="w-[45rem] h-[45rem]" color="from-indigo-500/10 to-transparent" className="bottom-20 left-10" />

      {/* Floating Header */}
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-left z-10">
            <motion.span 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex px-3 py-1 text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/20 border border-purple-500/10 rounded-full"
            >
              🛡️ CCTV & Security Solution CRM
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]"
            >
              Your Security Business, <span className="bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-400 bg-clip-text text-transparent">Unified</span>
              <br />
              Enterprise CRM for CCTV Providers
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted leading-relaxed max-w-xl"
            >
              Streamline your security operations. Manage lead pipelines, log site survey camera metrics, calculate automated GST quotes, dispatch engineers with deployment checklists, and capture digital customer handovers.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="https://mohamedrayhans-ray-c.hf.space" target="_blank">
                <Button variant="primary" size="lg">
                  Launch App Portal
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2">
                <Play className="w-4.5 h-4.5 fill-current" />
                View Demo
              </Button>
            </motion.div>
          </div>

          {/* Hero Right Graphic illustration */}
          <div className="lg:col-span-6 z-10 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-[500px]"
            >
              <GlassCard className="p-4 bg-card/40 border border-border shadow-2xl relative">
                {/* Simulated CRM Window */}
                <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                    <span className="text-[10px] text-muted ml-2 font-mono">ray-c-crm_dashboard.html</span>
                  </div>
                  <span className="text-[9px] bg-purple-950/20 text-purple-400 border border-purple-500/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Active Project</span>
                </div>

                <div className="space-y-4">
                  {/* Lead Stats Card Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#0d0e12]/60 rounded-xl border border-border/40">
                      <span className="text-[10px] text-muted uppercase font-bold tracking-wider">Proposal Total</span>
                      <p className="text-sm font-extrabold text-foreground mt-1">₹1,45,890.00</p>
                      <span className="text-[8px] text-green-400 font-bold">Includes 18% GST</span>
                    </div>
                    <div className="p-3 bg-[#0d0e12]/60 rounded-xl border border-border/40">
                      <span className="text-[10px] text-muted uppercase font-bold tracking-wider">Camera Status</span>
                      <p className="text-sm font-extrabold text-foreground mt-1">16 Cameras</p>
                      <span className="text-[8px] text-purple-400 font-bold">12 Dome, 4 Bullet</span>
                    </div>
                  </div>

                  {/* Active Site Survey Checklist widget */}
                  <div className="p-3 bg-[#0d0e12]/40 rounded-xl border border-border/40 space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-muted border-b border-border/20 pb-1.5">
                      <span className="uppercase tracking-wider">Installation Checklist</span>
                      <span className="text-purple-400">75% Complete</span>
                    </div>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 rounded bg-purple-600 flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                        <span className="text-foreground line-through decoration-muted-foreground/50">Mount Cameras & route cabling</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 rounded bg-purple-600 flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                        <span className="text-foreground line-through decoration-muted-foreground/50">Setup NVR Rack & configure storage</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 rounded border border-border flex items-center justify-center text-transparent text-[8px] font-bold"></div>
                        <span className="text-muted">Final customer signoff on Handover Cert</span>
                      </div>
                    </div>
                  </div>

                  {/* Dispatch Engineer Log */}
                  <div className="p-3 bg-purple-600/10 border border-purple-500/10 rounded-xl flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2 text-purple-400 font-bold">
                      <Camera className="w-3.5 h-3.5" />
                      <span>Site survey dispatched</span>
                    </div>
                    <span className="text-purple-400 font-semibold font-mono">Tech: Abitha</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. TRUSTED SECTION */}
      <section className="py-12 border-y border-border/40 bg-card/10 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-muted">
            The CRM of choice for leading security system integrators
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-center opacity-70">
            {[
              { label: "CCTV Installation", icon: Camera },
              { label: "Lead Pipeline", icon: Layers },
              { label: "GST Proposals", icon: FileText },
              { label: "Signoff Signatures", icon: FileCheck },
              { label: "Inventory Warehouse", icon: HardDrive },
              { label: "After-Sales Support", icon: Shield }
            ].map((tech) => (
              <div key={tech.label} className="flex flex-col items-center gap-2 p-3 bg-card/30 border border-border/20 rounded-xl hover:opacity-100 transition-opacity">
                <tech.icon className="w-5 h-5 text-purple-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURE GRID */}
      <section id="features" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Core CRM Modules"
            title="Everything your security business needs"
            subtitle="Explore how Ray-C weaves site inspections, GST proposal calculators, technician dispatches, and signoff signature sheets into a unified CRM."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FeatureCard 
              icon={Layers}
              title="Interactive Lead Pipeline"
              description="Track inquiries from initial contact to won contracts. Automatic stage-advancement updates your leads as you log survey details and generate proposals."
            />
            <FeatureCard 
              icon={ClipboardList}
              title="Camera Inspection Site Surveys"
              description="Deploy engineers with pre-made checklists. Log camera counts (indoor/outdoor), specify NVR and rack positions, and record cabling distances on-site."
            />
            <FeatureCard 
              icon={FileText}
              title="Margin-Validating Proposals"
              description="Calculate margins on items directly. Ray-C automatically generates sequential serial numbers, adds 18% GST (CGST/SGST), and supports print layouts."
            />
            <FeatureCard 
              icon={Terminal}
              title="Technician Dispatches"
              description="Assign projects to service engineers and technicians. Track standard installation checklist items and capture progress updates."
            />
            <FeatureCard 
              icon={FileCheck}
              title="Digital Handover Signoffs"
              description="Generate PDF certificates on project completion. Capture touch-screen customer signatures, service ratings, and checklist history logs."
            />
            <FeatureCard 
              icon={Shield}
              title="Support & Warranty Tickets"
              description="Enforce support operations with ticket routing. Service engineers and support staff access ticket queues to log resolutions and replacement parts."
            />
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SHOWCASE */}
      <section id="showcase" className="py-24 bg-card/10 border-y border-border/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Platform Showcase"
            title="Sleek interface, robust security workflows"
            subtitle="Toggle through the distinct operational stages of the Ray-C CRM."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-12">
            {/* Showcase Selector Menu */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {showcaseTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeShowcaseTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveShowcaseTab(tab.id)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isActive 
                        ? "bg-purple-600 border-purple-500 text-white shadow-xl shadow-purple-900/10"
                        : "bg-card/40 border-border hover:bg-card/75 text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-purple-400"}`} />
                      <span className="text-sm font-bold">{tab.label}</span>
                    </div>
                    <p className={`text-xs mt-1.5 ${isActive ? "text-white/80" : "text-muted"}`}>
                      {tab.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Showcase Display Panel */}
            <div className="lg:col-span-8 flex justify-center">
              <GlassCard className="p-4 bg-card/60 w-full max-w-[680px] shadow-2xl relative min-h-[300px]">
                <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4 text-xs font-mono text-muted">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span>{activeShowcaseTab === "survey" ? "site_survey_form.json" : activeShowcaseTab === "proposal" ? "proposal_generator.py" : activeShowcaseTab === "dispatch" ? "dispatch_log.sh" : "handover_signoff.cert"}</span>
                </div>

                <div className="space-y-4">
                  {activeShowcaseTab === "survey" && (
                    <div className="space-y-3">
                      <p className="text-xs text-purple-400 font-mono">Survey Details:</p>
                      <div className="p-4 bg-[#0d0e12]/80 border border-border/40 rounded-xl text-xs space-y-2 font-mono">
                        <div className="flex justify-between"><span>Building Type:</span><span className="text-white">Commercial Office</span></div>
                        <div className="flex justify-between"><span>Dome Cameras:</span><span className="text-white">12 Units</span></div>
                        <div className="flex justify-between"><span>Bullet Cameras:</span><span className="text-white">4 Units</span></div>
                        <div className="flex justify-between"><span>Estimated Cable:</span><span className="text-white">350 Meters</span></div>
                        <div className="flex justify-between"><span>Storage Rack:</span><span className="text-white">12U Wall Mount</span></div>
                      </div>
                    </div>
                  )}

                  {activeShowcaseTab === "proposal" && (
                    <div className="space-y-3">
                      <p className="text-xs text-purple-400 font-mono">GST Quote Breakdown:</p>
                      <div className="p-4 bg-[#0d0e12]/80 border border-border/40 rounded-xl text-xs space-y-2 font-mono">
                        <div className="flex justify-between"><span>16ch NVR 4K:</span><span className="text-white">₹24,500.00</span></div>
                        <div className="flex justify-between"><span>IP Cameras (x16):</span><span className="text-white">₹72,000.00</span></div>
                        <div className="flex justify-between"><span>Cables & Accs:</span><span className="text-white">₹15,000.00</span></div>
                        <div className="flex justify-between border-t border-border/40 pt-2 font-bold"><span>Base Total:</span><span className="text-white">₹1,11,500.00</span></div>
                        <div className="flex justify-between text-purple-400 font-bold"><span>GST (CGST/SGST 9% each):</span><span>₹20,070.00</span></div>
                        <div className="flex justify-between border-t-2 border-purple-500 pt-2 font-bold text-sm text-purple-400"><span>Grand Total:</span><span>₹1,31,570.00</span></div>
                      </div>
                    </div>
                  )}

                  {activeShowcaseTab === "dispatch" && (
                    <div className="space-y-3">
                      <p className="text-xs text-purple-400 font-mono">Dispatches & Installation Checklists:</p>
                      <div className="p-3 bg-[#0d0e12]/80 border border-border/40 rounded-xl font-mono text-[11px] text-gray-400 space-y-1">
                        <p className="text-purple-400">&gt; dispatch_engineer --name "Abitha" --project "PROJ-2026-0041"</p>
                        <p className="text-green-400">✓ Assigned engineer scheduled for CCTV mounting</p>
                        <p className="text-purple-400">&gt; check_cabling_status</p>
                        <p className="text-green-400">✓ Cat6 cabling layout confirmed (350 meters routed)</p>
                        <p className="text-purple-400">&gt; initialize_nvr_config</p>
                        <p className="text-green-400">✓ NVR active, HDD 4TB raid group configured successfully</p>
                      </div>
                    </div>
                  )}

                  {activeShowcaseTab === "handover" && (
                    <div className="space-y-4 py-6 text-center">
                      <div className="w-full max-w-[280px] mx-auto p-4 border border-dashed border-border rounded-xl bg-[#0d0e12]/60 flex items-center justify-center min-h-[90px] relative">
                        <span className="absolute top-2 left-2 text-[8px] text-muted uppercase tracking-wider font-bold">Customer Signature Pad</span>
                        <svg className="w-48 h-12 stroke-purple-400 stroke-2 fill-none" viewBox="0 0 200 50">
                          <path d="M10 40 Q 50 10 90 30 T 170 10" />
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-foreground">Handover Signoff Validated!</p>
                      <p className="text-xs text-green-400">Status advanced to: Project Completed</p>
                    </div>
                  )}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Bento Grid"
            title="What Ray-C Can Do"
            subtitle="The toolkit that makes Ray-C an indispensable manager for surveillance contracts and execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BentoCard 
              title="GST Proposal Serial Quotes"
              description="Calculate quotes with 18% GST (CGST/SGST), margin evaluations, and print serial logs."
              icon={<FileText className="w-5 h-5" />}
              span="md:col-span-2"
            />
            <BentoCard 
              title="Warehouse Inventory Tracking"
              description="Track cameras, DVRs, racks, and accessories with warning alerts for items below threshold."
              icon={<HardDrive className="w-5 h-5" />}
              span="md:col-span-1"
            />
            <BentoCard 
              title="Active Dispatches"
              description="Track technician dispatch pipelines and monitor project checklists."
              icon={<Terminal className="w-5 h-5" />}
              span="md:col-span-1"
            />
            <BentoCard 
              title="Handover Certificates"
              description="Generate PDFs with signature signoffs and customer satisfaction feedback."
              icon={<FileCheck className="w-5 h-5" />}
              span="md:col-span-2"
            />
            <BentoCard 
              title="Camera Surveys"
              description="Inspect commercial and residential buildings and log dome/bullet counts."
              icon={<Camera className="w-5 h-5" />}
              span="md:col-span-2"
            />
            <BentoCard 
              title="Support Tickets"
              description="Maintain warrantied security components and log engineering findings."
              icon={<Shield className="w-5 h-5" />}
              span="md:col-span-1"
            />
          </div>
        </div>
      </section>

      {/* 6. AI WORKFLOW TIMELINE */}
      <section id="how-it-works" className="py-24 bg-card/10 border-y border-border/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Workflow Timeline"
            title="The security project lifecycle"
            subtitle="Trace your pipeline stages from inquiry logging to customer handover certificate signoff."
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mt-12 relative">
            {[
              { step: "01", label: "Lead Inquired", desc: "Sales reps log customer requirements and select lead sources.", icon: Users },
              { step: "02", label: "Site Inspection", desc: "Dispatch service engineers to map camera counts, NVRs, and cabling.", icon: ClipboardList },
              { step: "03", label: "GST Quote Proposal", desc: "Calculate margins, automatically append 18% GST, and export PDF.", icon: FileText },
              { step: "04", label: "CCTV Installation", desc: "Deploy technicians to mount hardware and check off checklist tasks.", icon: Terminal },
              { step: "05", label: "Digital Handover", desc: "Collect customer signatures, capture ratings, and complete projects.", icon: FileCheck }
            ].map((node, i) => (
              <div key={node.step} className="flex flex-col items-center text-center p-6 bg-card/40 border border-border/50 rounded-2xl relative">
                <span className="text-3xl font-extrabold text-purple-500/20 absolute top-4 left-4">{node.step}</span>
                <node.icon className="w-8 h-8 text-purple-400 mb-4" />
                <h4 className="text-base font-bold text-foreground">{node.label}</h4>
                <p className="text-xs text-muted mt-2 leading-relaxed">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMPARISON SECTION */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Comparison"
            title="Built specifically for security systems"
            subtitle="Generic CRMs fail to address on-site camera counts and technical dispatches. See why Ray-C stands out."
          />

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-card/20">
                  <th className="p-4 font-bold text-foreground">Workflows</th>
                  <th className="p-4 text-muted">Excel / Spreadsheets</th>
                  <th className="p-4 text-muted">Generic CRM</th>
                  <th className="p-4 font-bold text-purple-400">Ray-C CRM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {[
                  { name: "Site Survey Checklists", standard: false, chatbot: false, ray: true },
                  { name: "Margin-Checking GST Estimates", standard: false, chatbot: false, ray: true },
                  { name: "Technician Dispatches", standard: true, chatbot: false, ray: true },
                  { name: "Digital Signature Handovers", standard: false, chatbot: false, ray: true },
                  { name: "Structured CCTV Checklist Seeding", standard: false, chatbot: false, ray: true }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-card/10 transition-colors">
                    <td className="p-4 font-bold text-foreground">{row.name}</td>
                    <td className="p-4">{row.standard ? <Check className="w-4 h-4 text-purple-400" /> : "—"}</td>
                    <td className="p-4">{row.chatbot ? <Check className="w-4 h-4 text-purple-400" /> : "—"}</td>
                    <td className="p-4 font-bold text-purple-400"><Check className="w-5 h-5 text-purple-400" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-card/10 border-y border-border/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Testimonials"
            title="Trusted by security contractors"
            subtitle="See how security dealers and engineers improve their turnaround times using Ray-C."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Fahi Rayhan", title: "CEO, Rayhan Surveillance", quote: "Ray-C streamlined our entire workflow. We log survey details and generate GST quotes inside a single client dashboard." },
              { name: "Veloxen S", title: "Project Manager, Velox Security", quote: "The digital signature pad and handover certificate feature saved us days. Clients sign on-site and the project closes." },
              { name: "Mohammad R", title: "Service Lead", quote: "We track dispatches and technical checklists easily. The support ticket queue makes tracking warranties very clean." }
            ].map((t, i) => (
              <GlassCard key={i} className="p-6 flex flex-col justify-between h-full">
                <p className="text-sm text-muted italic">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-border/40">
                  <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white text-xs">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">{t.name}</h4>
                    <p className="text-[10px] text-muted">{t.title}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STATISTICS */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard value={10} suffix="x" label="Faster surveys" sublabel="compared to paper checksheets" />
            <StatCard value={95} suffix="%" label="Client satisfaction" sublabel="on project handovers" />
            <StatCard value={1200} suffix="+" label="Surveys completed" sublabel="and synced to Supabase" />
            <StatCard value={24} suffix="/7" label="Support ticket tracking" sublabel="always active" />
          </div>
        </div>
      </section>

      {/* 10. PRICING */}
      <section id="pricing" className="py-24 bg-card/10 border-y border-border/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle 
            badge="Pricing Plans"
            title="Plans for teams of all sizes"
            subtitle="Start organizing surveillance dispatches, tracking inventory thresholds, and building GST proposals."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <PricingCard 
              title="Starter"
              price="$0"
              description="Basic lead logs, customers directory, and site survey records."
              features={["Manage up to 50 active leads", "Site survey checklists", "Basic users directory"]}
              buttonText="Get Started"
            />
            <PricingCard 
              title="Pro"
              price="$49"
              isPopular={true}
              description="GST-calculating proposal builders and technician dispatches."
              features={["Unlimited active leads & customers", "GST proposal PDF exports", "Technician dispatches", "Handover signatures pad"]}
              buttonText="Upgrade to Pro"
            />
            <PricingCard 
              title="Enterprise"
              price="Custom"
              description="Private databases, custom CRM modules, and dedicated support."
              features={["Private Supabase database poolers", "Custom surveillance checklist presets", "Dedicated account support"]}
              buttonText="Contact Sales"
            />
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section id="faq" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle 
            badge="FAQ"
            title="Frequently Asked Questions"
          />

          <div className="space-y-4">
            <FAQItem 
              question="How do I configure my database connection?"
              answer="Ray-C connects directly to your own Supabase project. You copy the database pooler connection URI and paste it inside the DATABASE_URL environment secret in your deployment setting."
            />
            <FAQItem 
              question="Can technicians update checklists from their mobile phones?"
              answer="Yes, the interface is fully responsive. Technicians can view their assigned dispatches, update checklist ticks, and capture signatures from their phones on-site."
            />
            <FAQItem 
              question="Are GST rates custom-adjustable?"
              answer="By default, Ray-C CRM uses the standard 18% GST (9% CGST + 9% SGST) applicable to security system integrations, automatically validating proposal totals."
            />
            <FAQItem 
              question="Does the digital signature pad work on tablets?"
              answer="Yes, the signature pad uses standard HTML5 Canvas touch events, working smoothly on iPads, Android tablets, and touchscreen mobile phones."
            />
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section id="cta" className="py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <GlassCard className="p-8 sm:p-12 space-y-6 relative overflow-hidden bg-card/60">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 pointer-events-none" />
            <h3 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Ready to unify your CCTV operations?
            </h3>
            <p className="text-base sm:text-lg text-muted max-w-xl mx-auto">
              Launch Ray-C CRM today and experience a clean, modern, and high-performance workflow designed exclusively for security contractors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="https://mohamedrayhans-ray-c.hf.space" target="_blank">
                <Button variant="primary" size="lg">
                  Access Portal Now
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                Book a Live Demo
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
