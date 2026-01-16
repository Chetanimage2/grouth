import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { TopNavbar, Footer } from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Globe, Star, Zap, MessageSquare, TrendingUp, Users, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

// Rich Content Page Component
const ContentPage = ({ title, subtitle, icon: Icon, color, sections }: any) => (
  <div className="min-h-screen bg-white flex flex-col">
    <TopNavbar />
    <main className="flex-1 w-full">
      {/* Hero Section */}
      <section className={`py-32 px-4 bg-${color}-50/50 border-b-4 border-${color}-100 overflow-hidden relative`}>
        <div className={`absolute top-0 right-0 w-[800px] h-[800px] bg-${color}-200/20 rounded-full blur-[120px] -mr-64 -mt-64`} />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-${color}-100 text-${color}-600 text-xs font-bold uppercase tracking-widest mb-10 border-2 border-${color}-200`}>
              <Icon className="w-4 h-4" />
              <span>{title} Suite</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-bold text-slate-900 mb-10 tracking-tight leading-none">{title}</h1>
            <p className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium mb-12">
              {subtitle}
            </p>
            <div className="flex justify-center gap-6">
              <Button size="lg" className={`rounded-3xl px-12 h-16 bg-${color}-600 hover:bg-${color}-700 text-white text-xl font-bold shadow-2xl shadow-${color}-200`}>
                Start Strategy Audit
              </Button>
              <Button variant="outline" size="lg" className="rounded-3xl px-10 h-16 border-4 border-slate-100 text-xl font-bold">
                Learn Methodology
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Sections */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          {sections.map((section: any, i: number) => (
            <div key={i} className={`p-16 rounded-[60px] border-4 border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
              <div className={`w-16 h-16 rounded-2xl bg-${color}-100 text-${color}-600 flex items-center justify-center mb-10 border-2 border-${color}-200`}>
                <section.icon className="w-8 h-8" />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">{section.title}</h2>
              <p className="text-lg text-slate-500 leading-relaxed mb-10">{section.content}</p>
              <ul className="space-y-4">
                {section.bullets.map((bullet: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                    <ShieldCheck className={`w-5 h-5 text-${color}-500`} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-900 py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 text-center">
          {[
            { label: "Revenue Lift", value: "+34%", desc: "Average increase in first 6 months" },
            { label: "Dispute Win Rate", value: "92%", desc: "Success on Amazon & Walmart" },
            { label: "Brands Scaling", value: "2,500+", desc: "Boutique businesses trust us" },
            { label: "Data Points", value: "1.2B", desc: "Sentiment signals processed" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-6xl font-bold text-blue-400 mb-4 tracking-tighter">{stat.value}</p>
              <p className="text-lg font-bold mb-2 uppercase tracking-widest text-slate-300">{stat.label}</p>
              <p className="text-sm text-slate-500 font-bold">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

// Case Studies Page Component
const CaseStudiesPage = () => (
  <div className="min-h-screen bg-white flex flex-col">
    <TopNavbar />
    <main className="flex-1 w-full py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest mb-10 border-2 border-blue-100">
            <TrendingUp className="w-4 h-4" />
            <span>Success Stories</span>
          </div>
          <h1 className="text-7xl font-bold text-slate-900 mb-10 tracking-tight">Real Results for Real Brands.</h1>
          <p className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Discover how we've helped boutique e-commerce businesses scale their authority and reclaim their narrative.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {[
            {
              title: "Lumina Beauty: Reclaiming the Buy Box",
              category: "Marketplace Optimization",
              image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&q=80",
              content: "Facing a 30% drop in revenue due to counterfeit listings and malicious reviews, Lumina Beauty partnered with GrowthExa to secure their intellectual property and automate their sentiment defense.",
              result: "45% Revenue Lift",
              color: "blue"
            },
            {
              title: "Evergreen Home: Scaling Trust Globally",
              category: "Reputation Management",
              image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
              content: "Expanding into European markets required a unified reputation strategy. We implemented our multi-language sentiment engine to ensure brand consistency across 12 distinct platforms.",
              result: "92% Positive Sentiment",
              color: "orange"
            },
            {
              title: "Vivid Apparel: Social Proof Mastery",
              category: "Affiliate Protection",
              image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
              content: "Vivid Apparel needed to scale their influencer program without losing control of their high-end aesthetic. Our brand integrity tools monitored 1,200+ creators in real-time.",
              result: "12x ROI on Influencers",
              color: "purple"
            },
            {
              title: "Aura Skincare: The Amazon Turnaround",
              category: "Marketplace Optimization",
              image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
              content: "Recovering from a systematic attack by a competitor, Aura Skincare used our Concierge Appeal service to remove 400+ fake reviews in under 14 business days.",
              result: "Rank #1 Restored",
              color: "green"
            }
          ].map((post, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="rounded-[60px] overflow-hidden border-8 border-slate-50 mb-10 shadow-2xl relative aspect-[16/10]">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className={`absolute top-8 left-8 bg-${post.color}-600 text-white px-6 py-2 rounded-2xl text-sm font-bold shadow-xl`}>
                  {post.category}
                </div>
              </div>
              <h3 className="text-4xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
              <p className="text-xl text-slate-500 mb-10 leading-relaxed line-clamp-3">{post.content}</p>
              <div className="flex items-center justify-between border-t-4 border-slate-50 pt-10">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Impact Result</p>
                  <p className={`text-3xl font-bold text-${post.color}-600 tracking-tighter`}>{post.result}</p>
                </div>
                <Button variant="ghost" className="rounded-2xl font-bold h-14 px-8 text-lg">Read Case Study <ArrowRight className="ml-2" /></Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ecommerce">
        <ContentPage 
          title="E-commerce" 
          color="blue" 
          icon={Globe}
          subtitle="Precision optimization for modern marketplaces. We help boutique brands win the battle for attention and trust."
          sections={[
            {
              title: "Algorithmic Dominance",
              icon: TrendingUp,
              content: "Platforms prioritize trust. Our platform signals high authority to Amazon, Walmart, and Google algorithms, ensuring your products appear first when it matters most.",
              bullets: ["Organic Ranking Optimization", "Buy Box Protection", "Velocity Maintenance"]
            },
            {
              title: "Global Inventory Integrity",
              icon: Lock,
              content: "Protect your supply chain's reputation. We monitor for unauthorized distributors and counterfeiters that dilute your brand's market value.",
              bullets: ["IP Enforcement", "Authorized Seller Whitelisting", "Grey Market Monitoring"]
            }
          ]}
        />
      </Route>
      <Route path="/reputation">
        <ContentPage 
          title="Reputation" 
          color="orange" 
          icon={ShieldCheck}
          subtitle="Enterprise-grade sentiment defense for the boutique sector. Your narrative, protected at every scale."
          sections={[
            {
              title: "Crisis Management 2.0",
              icon: Zap,
              content: "Don't wait for a PR disaster. Our real-time sentiment alerts let you neutralize negative narratives before they scale beyond your control.",
              bullets: ["Instant Anomaly Alerts", "Escalation Protocols", "Automated Response Sets"]
            },
            {
              title: "Verified Social Proof",
              icon: Users,
              content: "The modern customer looks past the stars. We help you curate a deep library of authentic, verified feedback that builds lasting confidence.",
              bullets: ["Video Testimonial Harvesting", "Buyer Verification", "Review Aggregation"]
            }
          ]}
        />
      </Route>
      <Route path="/affiliate">
        <ContentPage 
          title="Affiliate" 
          color="purple" 
          icon={BarChart3}
          subtitle="Aesthetic integrity across your entire creator network. Ensure your brand is represented with precision by every partner."
          sections={[
            {
              title: "Creator Compliance",
              icon: ShieldCheck,
              content: "Your influencers are your brand. Our visual AI ensures that affiliate content aligns with your brand's strict aesthetic and legal guidelines.",
              bullets: ["Aesthetic Alignment Monitoring", "Legal Disclosure Tracking", "Engagement Quality Audit"]
            },
            {
              title: "Attribution Protection",
              icon: Globe,
              content: "Protect your margins. We identify coupon hijacking and affiliate fraud that costs boutique brands thousands in unnecessary commissions.",
              bullets: ["Margin Protection", "Fraud Detection", "Quality Score Attribution"]
            }
          ]}
        />
      </Route>
      <Route path="/case-studies" component={CaseStudiesPage} />
      <Route path="/about">
        <ContentPage 
          title="About" 
          color="slate" 
          icon={Briefcase}
          subtitle="The intersection of boutique values and enterprise technology. Meet the team scaling the next generation of e-commerce."
          sections={[
            {
              title: "Our Mission",
              icon: Star,
              content: "We believe boutique brands should have access to the same high-level reputation tools as Fortune 500 companies, without the corporate complexity.",
              bullets: ["Democratizing Data", "Championing Authenticity", "Scaling Through Trust"]
            },
            {
              title: "Proprietary AI Engine",
              icon: Zap,
              content: "At the heart of GrowthExa is a deep-learning model trained specifically on boutique retail sentiment, providing 10x the precision of generic tools.",
              bullets: ["Custom NLP Models", "Retail-Specific Datasets", "Predictive Analytics"]
            }
          ]}
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
