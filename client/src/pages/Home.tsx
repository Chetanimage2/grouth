import { Link } from "wouter";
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
  Activity,
  Zap,
  Globe
} from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopNavbar />
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* LEFT SIDEBAR - Clean & Minimal */}
          <aside className="hidden lg:block lg:w-56 xl:w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
              <NavigationSidebar />
              
              <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Star size={16} className="fill-blue-400 text-blue-400" />
                    <span className="font-bold text-lg">4.9/5.0</span>
                  </div>
                  <h3 className="text-sm font-bold mb-2">Verified TrustScore™</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    2,500+ boutique brands scaling with total authority.
                  </p>
                  <Button variant="secondary" size="sm" className="w-full rounded-xl font-bold text-xs h-9">Audit Report</Button>
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 min-w-0 space-y-24 pb-20">
            
            {/* HERO SECTION */}
            <section id="hero" className="relative">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div {...fadeIn}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
                    <Zap size={12} className="fill-blue-600" />
                    <span>Next-Gen Reputation Suite</span>
                  </div>
                  
                  <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05] mb-6">
                    Build a Brand That <br />
                    <span className="text-blue-600 italic">Commands Trust.</span>
                  </h1>
                  
                  <p className="text-lg text-slate-500 max-w-lg mb-8 leading-relaxed font-medium">
                    Stop losing customers to unfair feedback. Our AI platform monitors touchpoints, resolves disputes, and amplifies your brand's voice.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 mb-12">
                    <ContactDialog>
                      <Button size="lg" className="rounded-full px-8 h-14 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold shadow-lg shadow-blue-100">
                        Get Your Free Audit
                      </Button>
                    </ContactDialog>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg" className="rounded-full px-8 h-14 border border-slate-200 text-base font-bold hover:bg-slate-50">
                        View Results
                      </Button>
                    </Link>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+25}`} alt="User" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="flex gap-0.5 mb-1">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className="fill-orange-400 text-orange-400" />)}
                      </div>
                      <p className="text-xs font-bold text-slate-900">Rated 5/5 by Global Retailers</p>
                    </div>
                  </div>
                </motion.div>

                <div className="relative group">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 aspect-[4/5] relative bg-slate-50"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80" 
                      alt="Modern Workspace" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50 w-44">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp size={14} className="text-green-600" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Lift</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">+42%</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="absolute -left-12 bottom-12 bg-white rounded-3xl p-6 shadow-2xl border border-slate-50 w-72"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Activity size={18} className="text-blue-600" />
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sentiment Index</p>
                    </div>
                    <div className="flex justify-between items-end mb-4">
                      <span className="text-3xl font-bold text-slate-900 tracking-tight">94.8%</span>
                      <div className="bg-green-50 text-green-600 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-green-100">
                        <TrendingUp size={12} />
                        18%
                      </div>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
                      <div className="h-full bg-blue-500 w-[94%]" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Content Grid */}
            <section id="marketplace" className="scroll-mt-24">
              <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4 border border-slate-100">
                  <Globe size={12} />
                  <span>Marketplace Optimization</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Dominate the Conversation.</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { 
                    title: "Review Harvesting", 
                    desc: "Automated behavioral outreach that captures premium feedback at scale.", 
                    icon: MessageSquare, 
                    color: "blue"
                  },
                  { 
                    title: "Strategic Defense", 
                    desc: "Expert handling of unfair claims, restoring your primary listing status.", 
                    icon: ShieldCheck, 
                    color: "orange"
                  },
                  { 
                    title: "Brand Integrity", 
                    desc: "Monitor affiliate content and ensure visual consistency globally.", 
                    icon: Search, 
                    color: "purple"
                  },
                ].map((card, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-${card.color}-50 text-${card.color}-600 border border-${card.color}-100`}>
                      <card.icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-slate-900">{card.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">{card.desc}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-600 group-hover:gap-3 transition-all cursor-pointer">
                      Explore Module <ArrowRight size={14} />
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
