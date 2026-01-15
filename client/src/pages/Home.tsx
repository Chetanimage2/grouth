import { useFaqs } from "@/hooks/use-content";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { ContactDialog } from "@/components/ContactDialog";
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
  const { data: faqs, isLoading: isFaqsLoading } = useFaqs();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* LEFT SIDEBAR - Sticky Navigation */}
          <aside className="hidden lg:block lg:w-1/4 xl:w-1/5 shrink-0">
            <NavigationSidebar />
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-1 min-w-0 space-y-16 pb-20">
            
            {/* HERO SECTION */}
            <section id="hero" className="relative pt-8 lg:pt-0">
              <motion.div {...fadeIn} className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Star className="w-4 h-4 fill-primary" />
                  <span>TrustScore 4.9/5.0</span>
                </div>
                
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
                  Build a Brand That <br />
                  <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                    Commands Trust.
                  </span>
                </h1>
                
                <p className="text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
                  The premier reputation management platform for boutique e-commerce. 
                  We secure your digital footprint, optimize sentiment, and drive conversion through trust.
                </p>

                <div className="flex flex-wrap gap-4">
                  <ContactDialog>
                    <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                      Get Your Brand Audit
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </ContactDialog>
                  
                  <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-base border-slate-200 hover:bg-white hover:text-primary transition-all">
                    View Case Studies
                  </Button>
                </div>
              </motion.div>

              {/* Decorative Hero Image/Graphic */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-12 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-video relative group"
              >
                {/* Unsplash image: Modern minimalist office/tech vibe */}
                {/* <!-- modern office workspace clean desk tech --> */}
                <img 
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&h=900&fit=crop" 
                  alt="Modern Office" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-medium text-lg">GrowthExa Dashboard</p>
                    <p className="text-sm opacity-80">Real-time sentiment tracking active</p>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* MARKETPLACE OPTIMIZATION */}
            <section id="marketplace" className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-100 text-primary rounded-xl">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-display">Marketplace Optimization</h2>
                  <p className="text-slate-500">Maximize your visibility and authority.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Review Harvesting", desc: "Automated collection of verified buyer feedback across all channels.", icon: MessageSquare },
                  { title: "Dispute Resolution", desc: "Expert handling of unfair claims to protect your seller rating.", icon: ShieldCheck },
                  { title: "Brand Integrity", desc: "Monitoring for counterfeit listings and unauthorized sellers.", icon: Search },
                ].map((card, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-700 mb-4">
                      <card.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* SENTIMENT ANALYSIS */}
            <section id="sentiment" className="scroll-mt-24">
              <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
                
                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="inline-block p-3 bg-white/10 rounded-xl backdrop-blur-md mb-6">
                      <BarChart3 className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h2 className="text-3xl font-bold font-display mb-4">Customer Sentiment Mastery</h2>
                    <p className="text-slate-300 text-lg mb-8">
                      Our AI-driven engine analyzes thousands of data points to gauge true customer sentiment, allowing you to pivot strategies in real-time.
                    </p>
                    <ul className="space-y-4">
                      {["Real-time NLP Analysis", "Competitor Benchmarking", "Trend Prediction"].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-200">
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                    <div className="flex justify-between items-end mb-6">
                      <div>
                        <p className="text-sm text-slate-400">Total Sentiment Score</p>
                        <p className="text-4xl font-bold text-white mt-1">84%</p>
                      </div>
                      <div className="text-green-400 flex items-center gap-1 text-sm font-medium">
                        <TrendingUp className="w-4 h-4" />
                        +12.5%
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Positive</span>
                          <span>84%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 w-[84%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Neutral</span>
                          <span>12%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-500 w-[12%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Negative</span>
                          <span>4%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-red-500 w-[4%]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* GROWTH ECOSYSTEM */}
            <section id="ecosystem" className="scroll-mt-24">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold font-display mb-3">The GrowthExa Ecosystem</h2>
                <p className="text-slate-500 max-w-xl mx-auto">A holistic approach to scaling your brand through interconnected optimization strategies.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Product Excellence", icon: Star },
                  { label: "Review Refresh", icon: MessageSquare },
                  { label: "Algorithmic Lift", icon: TrendingUp },
                  { label: "Sales Conversion", icon: Users },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-sm">{item.label}</h3>
                  </div>
                ))}
              </div>
            </section>

            {/* MASTERY DETAILS */}
            <section id="details" className="scroll-mt-24">
              <h2 className="text-2xl font-bold font-display mb-8">Mastery Details</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "Buy Box Defense", text: "Secure your primary sales channel against hijackers." },
                  { title: "Fair-play Win-Back", text: "Recover lost customers through transparent policies." },
                  { title: "Beauty Authority", text: "Establish dominance in the crowded beauty sector." },
                  { title: "Social Commerce", text: "Convert social engagement into direct sales." }
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-primary/50 transition-colors group">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-slate-500">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* BRAND SAFETY */}
            <section id="brand-safety" className="scroll-mt-24">
              <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="shrink-0 p-6 bg-white rounded-full shadow-lg text-primary">
                  <ShieldCheck className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-display mb-2">Brand Safety & Compliance</h2>
                  <p className="text-slate-600 mb-6">
                    Our "Anti-Fake Protocols" and strict policy alignment ensure your brand never suffers from bad actors or platform penalties.
                  </p>
                  <div className="flex gap-4">
                    <div className="px-4 py-2 bg-white rounded-lg border border-blue-100 text-sm font-medium text-slate-700">
                      Policy Alignment
                    </div>
                    <div className="px-4 py-2 bg-white rounded-lg border border-blue-100 text-sm font-medium text-slate-700">
                      IP Protection
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24">
              <h2 className="text-2xl font-bold font-display mb-8">Reputation FAQ</h2>
              
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {isFaqsLoading ? (
                  <div className="p-8 text-center text-muted-foreground">Loading FAQs...</div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {faqs?.map((faq, i) => (
                      <AccordionItem key={faq.id} value={`item-${i}`} className="px-6 border-b-slate-100 last:border-0">
                        <AccordionTrigger className="text-left font-medium text-slate-800 hover:text-primary py-5">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                    {/* Fallback static FAQs if none in DB yet */}
                    {!faqs?.length && [
                      { q: "Can you remove negative Amazon reviews?", a: "We use TOS-compliant methods to petition for the removal of reviews that violate platform policies." },
                      { q: "How long does a brand audit take?", a: "Typically 2-3 business days for a comprehensive report." },
                      { q: "Do you offer white-label services?", a: "Yes, we partner with agencies to provide white-label reputation management." }
                    ].map((item, i) => (
                      <AccordionItem key={`static-${i}`} value={`static-${i}`} className="px-6 border-b-slate-100 last:border-0">
                        <AccordionTrigger className="text-left font-medium text-slate-800 hover:text-primary py-5">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </div>
            </section>
            
          </main>
        </div>
      </div>
      
      {/* Sticky Bottom CTA for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border z-50">
         <ContactDialog>
            <Button className="w-full rounded-full shadow-lg" size="lg">Get Your Brand Audit</Button>
         </ContactDialog>
      </div>

      {/* Footer CTA */}
      <footer className="bg-primary py-16 text-center text-white mt-12 mb-16 lg:mb-0">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Elevate Your Brand Perception Today</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Don't let negative sentiment hold you back. Take control of your narrative with our enterprise-grade tools.
          </p>
          <ContactDialog>
            <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 text-primary font-bold shadow-xl hover:bg-white transition-colors">
              Get Your Free Audit
            </Button>
          </ContactDialog>
        </div>
      </footer>
    </div>
  );
}
