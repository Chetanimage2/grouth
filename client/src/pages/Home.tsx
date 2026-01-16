import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ContactDialog } from "@/components/ContactDialog";
import { TopNavbar, Footer } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  BarChart3, 
  TrendingUp, 
  Users, 
  Star,
  Search,
  MessageSquare,
  Activity
} from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopNavbar />
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* LEFT SIDEBAR - Wider and Darker Borders */}
          <aside className="hidden lg:block lg:w-1/3 xl:w-1/4 shrink-0">
            <div className="sticky top-24 space-y-6">
              <NavigationSidebar className="border-slate-300 border-2" />
              
              {/* TrustScore Card */}
              <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-xl border-2 border-blue-700">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 fill-white" />
                  <span className="font-bold text-lg">TrustScore™ 4.9</span>
                </div>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Average rating boost for our boutique clients within 90 days.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 min-w-0 space-y-20 pb-20">
            
            {/* HERO SECTION - REDESIGNED */}
            <section id="hero" className="relative">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div {...fadeIn}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-6 border border-orange-200">
                    <Star className="w-3 h-3 fill-orange-600" />
                    <span>Elite Reputation Management</span>
                  </div>
                  
                  <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8">
                    Build a <br />
                    Brand That <br />
                    <span className="text-blue-600 italic">Commands Trust.</span>
                  </h1>
                  
                  <p className="text-xl text-slate-600 max-w-lg mb-10 leading-relaxed">
                    In the boutique e-commerce world, perception is reality. We safeguard your digital presence across marketplaces and turn customer sentiment into your strongest asset.
                  </p>

                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                        </div>
                      ))}
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                        +2k
                      </div>
                    </div>
                    <div>
                      <div className="flex gap-0.5 mb-1">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />)}
                      </div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">Trusted by global boutique brands</p>
                    </div>
                  </div>
                </motion.div>

                <div className="relative">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="rounded-[40px] overflow-hidden shadow-2xl border-4 border-slate-100 aspect-[4/5] relative"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1522071823991-b96c0d37c747?w=800&q=80" 
                      alt="Team Working" 
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Floating Sentiment Card */}
                  <motion.div 
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="absolute -left-12 bottom-12 bg-white rounded-3xl p-6 shadow-2xl border-2 border-slate-100 w-64"
                  >
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Sentiment Real-Time</p>
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-3xl font-bold text-slate-900">92%</span>
                      <div className="bg-green-100 text-green-600 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        14%
                      </div>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                      <div className="h-full bg-red-400 w-[15%]" />
                      <div className="h-full bg-orange-400 w-[20%]" />
                      <div className="h-full bg-green-400 flex-1" />
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase">
                      <span>Critical</span>
                      <span>Positive</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Marketplace Section with Darker Borders */}
            <section id="marketplace" className="scroll-mt-24">
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Review Harvesting", desc: "Automated collection of verified buyer feedback across all channels.", icon: MessageSquare, color: "blue" },
                  { title: "Dispute Resolution", desc: "Expert handling of unfair claims to protect your seller rating.", icon: ShieldCheck, color: "orange" },
                  { title: "Brand Integrity", desc: "Protect your affiliate partnerships and high-end boutique aesthetic.", icon: Search, color: "green" },
                ].map((card, i) => (
                  <div key={i} className="bg-white p-8 rounded-[32px] border-2 border-slate-200 shadow-sm hover:shadow-xl transition-all group">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${card.color}-50 text-${card.color}-600 border-2 border-${card.color}-100`}>
                      <card.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900">{card.title}</h3>
                    <p className="text-slate-500 leading-relaxed mb-6">{card.desc}</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        Automated Workflows
                      </div>
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        Policy Compliance
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
