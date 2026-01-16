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
  Globe,
  Lock,
  Briefcase
} from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  };

  const homeSidebarItems = [
    { id: "hero", label: "Overview", icon: Globe },
    { id: "marketplace", label: "Optimization", icon: Activity },
    { id: "sentiment", label: "Sentiment", icon: BarChart3 },
    { id: "ecosystem", label: "Ecosystem", icon: Zap },
    { id: "details", label: "Mastery", icon: Briefcase },
    { id: "brand-safety", label: "Compliance", icon: ShieldCheck },
    { id: "faq", label: "Support FAQ", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopNavbar />
      
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <aside className="hidden lg:block lg:w-56 xl:w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
              <NavigationSidebar items={homeSidebarItems} title="Home Hub" />
              
              <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden group border-2 border-slate-800">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Star size={16} className="fill-blue-400 text-blue-400" />
                    <span className="font-bold text-lg">4.9/5.0</span>
                  </div>
                  <h3 className="text-sm font-bold mb-2 uppercase tracking-tighter">Verified TrustScore™</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    2,500+ boutique brands scaling with total authority.
                  </p>
                  <Button variant="secondary" size="sm" className="w-full rounded-xl font-bold text-xs h-9">Audit Report</Button>
                </div>
              </div>
            </div>
          </aside>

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
                    In the boutique e-commerce world, perception is reality. We safeguard your digital presence across marketplaces and turn customer sentiment into your strongest asset.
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
                    className="rounded-[40px] overflow-hidden shadow-2xl border-2 border-slate-200 aspect-[4/5] relative bg-slate-50"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80" 
                      alt="Modern Workspace" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border-2 border-slate-100 w-44">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp size={14} className="text-green-600" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Lift</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">+42%</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Marketplace Reputation Optimization */}
            <section id="marketplace" className="scroll-mt-24">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Marketplace Reputation Optimization</h2>
                <p className="text-slate-500 max-w-2xl mx-auto text-sm">We dominate the conversation on major platforms where your customers shop most.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Review Harvesting", icon: MessageSquare, color: "blue", desc: "Automated, ethical workflows to increase your 5-star review volume." },
                  { title: "Dispute Resolution", icon: ShieldCheck, color: "orange", desc: "Proactive management of unfair or policy-violating reviews." },
                  { title: "Brand Integrity", icon: Search, color: "green", desc: "Protect your affiliate partnerships and high-end boutique aesthetic." }
                ].map((card, i) => (
                  <div key={i} className="bg-white p-8 rounded-[32px] border-2 border-slate-200 shadow-sm hover:shadow-md transition-all text-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-${card.color}-50 text-${card.color}-600 border border-${card.color}-100`}>
                      <card.icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-3">{card.title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-6">{card.desc}</p>
                    <ul className="text-[10px] font-bold text-slate-400 uppercase tracking-widest space-y-2">
                      <li className="flex items-center justify-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> High Success Rate</li>
                      <li className="flex items-center justify-center gap-1"><CheckCircle2 size={12} className="text-green-500" /> TOS Compliant</li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Customer Sentiment Mastery */}
            <section id="sentiment" className="scroll-mt-24">
              <div className="bg-slate-900 rounded-[48px] p-12 lg:p-16 text-white relative overflow-hidden border-2 border-slate-800">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-4xl font-bold mb-6">Customer Sentiment Mastery</h2>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">We don't just track stars, we analyze emotions. Our AI-driven strategy identifies the exact psychological triggers that lead to sales.</p>
                    <div className="space-y-6">
                      {[
                        { title: "Natural Language Processing", icon: Zap },
                        { title: "Trend Forecasting", icon: TrendingUp }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10"><item.icon size={18} className="text-blue-400" /></div>
                          <span className="font-bold text-sm">{item.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "Positive", value: "84%", color: "blue" },
                      { label: "Neutral", value: "12%", color: "slate" },
                      { label: "Negative", value: "4%", color: "red" }
                    ].map((stat, i) => (
                      <div key={i} className="p-8 rounded-[32px] bg-white/5 border border-white/10 text-center">
                        <p className="text-3xl font-bold mb-1">{stat.value}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Growth Ecosystem */}
            <section id="ecosystem" className="scroll-mt-24">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">The GrowthExa Ecosystem</h2>
                <p className="text-slate-500 max-w-2xl mx-auto text-sm">A high-performance flywheel where reviews, social proof, and algorithmic trust accelerate your sales velocity.</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Product Excellence", icon: Star },
                  { title: "Review Refresh", icon: MessageSquare },
                  { title: "Algorithmic Lift", icon: Zap },
                  { title: "Sales Conversion", icon: Users }
                ].map((item, i) => (
                  <div key={i} className="p-8 rounded-[32px] border-2 border-slate-200 bg-slate-50/50 text-center group hover:bg-white hover:shadow-lg transition-all">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-100 border border-blue-500"><item.icon size={20} /></div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Reputation Intelligence FAQ</h2>
                <p className="text-slate-500 text-sm">Common questions about boutique agency reputation management.</p>
              </div>
              <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                  {[
                    { q: "Can you remove negative Amazon reviews?", a: "We use TOS-compliant methods to petition for removal of policy-violating reviews." },
                    { q: "How do you handle sentiment for new product launches?", a: "Our pre-launch modules seed trust signals early to ensure a strong start." },
                    { q: "Does this integrate with Shopify?", a: "Yes, we have native integrations for all major e-commerce stacks." }
                  ].map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b border-slate-200">
                      <AccordionTrigger className="text-sm font-bold text-slate-900 hover:text-blue-600 py-6">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-xs text-slate-500 leading-relaxed pb-6">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Final CTA */}
            <section className="bg-blue-600 rounded-[48px] p-16 text-white text-center shadow-2xl relative overflow-hidden border-2 border-blue-700">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700" />
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6 tracking-tight">Elevate Your Brand Perception Today.</h2>
                <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto font-medium">Stop leaving your reputation to chance. Let our boutique team engineer your success.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button variant="secondary" size="lg" className="rounded-2xl px-10 h-14 font-bold text-blue-600 shadow-xl">Get Your Brand Audit</Button>
                  <Button variant="ghost" className="text-white hover:text-blue-100 font-bold h-14">Speak with a Strategist <ArrowRight className="ml-2" /></Button>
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
