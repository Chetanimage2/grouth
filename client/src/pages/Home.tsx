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
  Briefcase,
  Lock,
  Globe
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
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* LEFT SIDEBAR - Wider and Rounded */}
          <aside className="hidden lg:block lg:w-[320px] xl:w-[380px] shrink-0">
            <div className="sticky top-28 space-y-8">
              <NavigationSidebar className="border-slate-300 border-2" />
              
              <div className="bg-blue-600 rounded-[40px] p-10 text-white shadow-2xl border-4 border-blue-700 relative overflow-hidden group">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Star className="w-8 h-8 fill-white text-white" />
                    <span className="font-bold text-3xl">4.9</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">TrustScore™ Verified</h3>
                  <p className="text-blue-100 text-sm leading-relaxed mb-6">
                    Join over 2,500+ boutique brands that have scaled their marketplace authority using our proprietary sentiment engine.
                  </p>
                  <Button variant="secondary" className="w-full rounded-2xl font-bold py-6">View Global Ratings</Button>
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 min-w-0 space-y-24 pb-20">
            
            {/* HERO SECTION */}
            <section id="hero" className="relative">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div {...fadeIn} className="relative z-10">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest mb-10 border-2 border-orange-200">
                    <Zap className="w-4 h-4 fill-orange-600" />
                    <span>Next-Gen Reputation Suite</span>
                  </div>
                  
                  <h1 className="font-display text-6xl lg:text-8xl font-bold tracking-tight text-slate-900 leading-[1] mb-10">
                    Scale Your <br />
                    Brand with <br />
                    <span className="text-blue-600 underline decoration-blue-200 decoration-8 underline-offset-8">Total Trust.</span>
                  </h1>
                  
                  <p className="text-2xl text-slate-600 max-w-xl mb-12 leading-relaxed font-medium">
                    Stop losing customers to unfair feedback. Our AI-driven platform monitors every touchpoint, resolves disputes instantly, and amplifies your brand's true voice across the digital landscape.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-6 mb-16">
                    <ContactDialog>
                      <Button size="lg" className="rounded-3xl px-12 h-16 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold shadow-2xl shadow-blue-200">
                        Start Your Free Audit
                      </Button>
                    </ContactDialog>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg" className="rounded-3xl px-10 h-16 border-4 border-slate-100 text-xl font-bold hover:bg-slate-50">
                        View Results
                      </Button>
                    </Link>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-lg">
                          <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="User" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="flex gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />)}
                      </div>
                      <p className="text-sm font-bold text-slate-900">Rated 5/5 by Global Retailers</p>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Based on 12,000+ brand audits</p>
                    </div>
                  </div>
                </motion.div>

                <div className="relative group">
                  <div className="absolute -inset-4 bg-blue-100 rounded-[60px] blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700" />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="rounded-[50px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] border-8 border-white aspect-[4/5] relative bg-slate-100"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=90" 
                      alt="Modern Workspace" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    
                    {/* Floating Stats Overlay */}
                    <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-2xl border-2 border-white/50 w-56">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Growth</span>
                      </div>
                      <p className="text-3xl font-bold text-slate-900">+42%</p>
                      <p className="text-xs text-slate-500 font-bold">Revenue Lift in 30 Days</p>
                    </div>
                  </motion.div>
                  
                  {/* Floating Sentiment Card */}
                  <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="absolute -left-16 bottom-16 bg-white rounded-[40px] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-4 border-slate-50 w-80"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <Activity className="w-6 h-6 text-blue-600" />
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Sentiment Index</p>
                    </div>
                    <div className="flex justify-between items-end mb-6">
                      <span className="text-5xl font-bold text-slate-900 tracking-tighter">94.8%</span>
                      <div className="bg-green-100 text-green-600 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border-2 border-green-200">
                        <TrendingUp className="w-4 h-4" />
                        18%
                      </div>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
                      <div className="h-full bg-red-400 w-[8%] shadow-sm" />
                      <div className="h-full bg-orange-400 w-[12%] shadow-sm" />
                      <div className="h-full bg-blue-500 flex-1 shadow-sm" />
                    </div>
                    <div className="flex justify-between mt-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="text-red-400">Critical</span>
                      <span className="text-blue-500">Exceptional</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Marketplace Section */}
            <section id="marketplace" className="scroll-mt-32">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6 border-2 border-blue-100">
                    <Globe className="w-4 h-4" />
                    <span>Marketplace Optimization</span>
                  </div>
                  <h2 className="text-5xl font-bold text-slate-900 mb-6">Dominate the Conversation.</h2>
                  <p className="text-xl text-slate-500 font-medium leading-relaxed">
                    We specialize in high-stakes marketplaces where trust is the ultimate currency. Our tools give you the unfair advantage in conversion and authority.
                  </p>
                </div>
                <Button variant="link" className="text-blue-600 font-bold text-lg group">
                  Explore Strategies <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-10">
                {[
                  { 
                    title: "Advanced Review Harvesting", 
                    desc: "Leverage automated, behavioral-triggered outreach that captures the highest quality customer feedback at scale.", 
                    icon: MessageSquare, 
                    color: "blue",
                    features: ["TOS-Compliant Automation", "Sentiment Segmenting", "Response Management"]
                  },
                  { 
                    title: "Strategic Dispute Resolution", 
                    desc: "Our policy experts handle unfair claims and fake reviews, restoring your seller health and primary listing status.", 
                    icon: ShieldCheck, 
                    color: "orange",
                    features: ["Concierge Appeal Support", "Policy Violation Tracking", "Success Rate Reporting"]
                  },
                  { 
                    title: "Brand Aesthetic Integrity", 
                    desc: "Maintain your luxury or boutique identity by monitoring affiliate content and ensuring visual consistency globally.", 
                    icon: Search, 
                    color: "purple",
                    features: ["Visual Search Monitoring", "Affiliate Compliance", "Counterfeit Alerts"]
                  },
                ].map((card, i) => (
                  <div key={i} className="bg-white p-10 rounded-[48px] border-4 border-slate-100 shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all group relative overflow-hidden">
                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-10 bg-${card.color}-50 text-${card.color}-600 border-4 border-${card.color}-100 group-hover:scale-110 transition-transform`}>
                      <card.icon className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold mb-6 text-slate-900 leading-tight">{card.title}</h3>
                    <p className="text-slate-500 text-lg leading-relaxed mb-8">{card.desc}</p>
                    <div className="space-y-4 pt-4 border-t-2 border-slate-50">
                      {card.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          {feat}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* New Ecosystem Section */}
            <section id="ecosystem" className="scroll-mt-32 py-12">
              <div className="bg-slate-900 rounded-[60px] p-16 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -mr-64 -mt-64" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -ml-40 -mb-40" />
                
                <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                  <div>
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-blue-400 text-xs font-bold uppercase tracking-widest mb-10 border border-white/20">
                      <Zap className="w-4 h-4" />
                      <span>The GrowthExa Ecosystem</span>
                    </div>
                    <h2 className="text-6xl font-bold font-display mb-10 leading-[1.1]">The Engine of Sustainable Growth.</h2>
                    <p className="text-2xl text-slate-300 mb-12 leading-relaxed">
                      Reputation is more than just stars—it's the foundation of your entire e-commerce funnel. Our ecosystem ensures every piece of data works together to drive revenue.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-8">
                      {[
                        { title: "Algorithmic Lift", desc: "Improved trust scores lead directly to higher organic ranking.", icon: TrendingUp },
                        { title: "Conversion Engine", desc: "Verified social proof reduces customer friction instantly.", icon: Users },
                        { title: "Price Elasticity", desc: "High trust allows you to command premium pricing tiers.", icon: Lock },
                        { title: "Global Reach", icon: Globe, desc: "Consistent reputation across international markets." }
                      ].map((item, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                          <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6">
                            <item.icon className="w-6 h-6" />
                          </div>
                          <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                          <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="bg-white/5 backdrop-blur-xl border-4 border-white/10 rounded-[48px] p-12 shadow-2xl">
                      <div className="space-y-12">
                        <div>
                          <div className="flex justify-between items-end mb-4">
                            <h4 className="text-xl font-bold text-white">Trust Inflow Velocity</h4>
                            <span className="text-2xl font-bold text-blue-400">92/100</span>
                          </div>
                          <div className="h-4 bg-white/10 rounded-full overflow-hidden p-1 shadow-inner">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: '92%' }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full" 
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
                            <p className="text-4xl font-bold text-white mb-2">12k+</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Reviews Analyzed</p>
                          </div>
                          <div className="p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
                            <p className="text-4xl font-bold text-green-400 mb-2">98%</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Success Rate</p>
                          </div>
                        </div>
                        <Button className="w-full h-16 rounded-3xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg">Download Performance Report</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
