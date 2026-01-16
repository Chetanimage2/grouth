import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { PageLayout } from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Globe, Star, Zap, MessageSquare, TrendingUp, Users, Briefcase, Lock, FileText, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContentPage = ({ title, subtitle, icon: Icon, color, sections }: any) => (
  <PageLayout>
    <section className="mb-16">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-${color}-50 text-${color}-600 text-[10px] font-bold uppercase tracking-widest mb-6 border border-${color}-100`}>
          <Icon size={12} />
          <span>{title} Suite</span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-none">{title}</h1>
        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed font-medium mb-10">
          {subtitle}
        </p>
      </motion.div>
    </section>

    <div className="space-y-12">
      {sections.map((section: any, i: number) => (
        <div key={i} className="p-10 rounded-3xl border border-slate-100 bg-slate-50/50">
          <div className={`w-12 h-12 rounded-xl bg-${color}-100 text-${color}-600 flex items-center justify-center mb-6 border border-${color}-200`}>
            <section.icon size={20} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{section.title}</h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-8">{section.content}</p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {section.bullets.map((bullet: string, idx: number) => (
              <li key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <ShieldCheck size={14} className={`text-${color}-500`} />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </PageLayout>
);

const CaseStudiesPage = () => (
  <PageLayout>
    <div className="text-center mb-16">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Case Studies</h1>
      <p className="text-slate-500 max-w-xl mx-auto">Real results from real boutique brands using GrowthExa.</p>
    </div>
    <div className="grid gap-12">
      {[
        { title: "Lumina Beauty Expansion", result: "+45% Revenue", desc: "How we secured the buy box and doubled conversion in 90 days." },
        { title: "Evergreen Global Launch", result: "92% Sentiment", desc: "Unified reputation management across 12 international platforms." }
      ].map((caseStudy, i) => (
        <div key={i} className="group p-8 rounded-3xl border border-slate-100 bg-white hover:shadow-xl transition-all">
          <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{caseStudy.title}</h3>
          <p className="text-sm text-slate-500 mb-6">{caseStudy.desc}</p>
          <div className="flex justify-between items-center pt-6 border-t border-slate-50">
            <span className="text-blue-600 font-bold">{caseStudy.result}</span>
            <Button variant="ghost" size="sm" className="font-bold">Read Case Study <ArrowRight size={14} className="ml-1" /></Button>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

const CareersPage = () => (
  <PageLayout>
    <div className="mb-16">
      <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Join GrowthExa</h1>
      <p className="text-slate-500 max-w-2xl leading-relaxed">Help us build the future of boutique e-commerce reputation. We're looking for passionate engineers and strategists.</p>
    </div>
    <div className="space-y-6">
      {[
        { role: "Senior Frontend Engineer", type: "Remote", dept: "Engineering" },
        { role: "Reputation Strategist", type: "London/Remote", dept: "Strategy" },
        { role: "Data Scientist (NLP)", type: "Remote", dept: "AI & ML" }
      ].map((job, i) => (
        <div key={i} className="p-6 rounded-2xl border border-slate-100 hover:border-blue-200 bg-slate-50/50 flex justify-between items-center group">
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{job.role}</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">{job.dept} • {job.type}</p>
          </div>
          <Button size="sm" variant="outline" className="rounded-xl font-bold text-xs">Apply Now</Button>
        </div>
      ))}
    </div>
  </PageLayout>
);

const LegalPage = ({ title, content }: any) => (
  <PageLayout>
    <div className="prose prose-slate max-w-none">
      <h1 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">{title}</h1>
      <div className="space-y-8 text-slate-600 leading-relaxed">
        {content.map((p: string, i: number) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  </PageLayout>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ecommerce">
        <ContentPage title="E-commerce" color="blue" icon={Globe} subtitle="Strategic optimization for boutique retailers on major marketplaces." sections={[{ title: "Buy Box Defense", icon: ShieldCheck, content: "Maintain your revenue share against competitors.", bullets: ["Automation", "Alerts", "Scaling"] }]} />
      </Route>
      <Route path="/reputation">
        <ContentPage title="Reputation" color="orange" icon={MessageSquare} subtitle="Protect your brand narrative with real-time sentiment analysis." sections={[{ title: "Sentiment Engine", icon: Zap, content: "Our AI processes billions of data points.", bullets: ["Real-time", "Accurate", "Global"] }]} />
      </Route>
      <Route path="/affiliate">
        <ContentPage title="Affiliate" color="purple" icon={Users} subtitle="Consistency across your influencer and partner network." sections={[{ title: "Integrity Monitor", icon: BarChart3, content: "Ensure every affiliate represents you perfectly.", bullets: ["Visual AI", "Compliance", "Fraud Detection"] }]} />
      </Route>
      <Route path="/case-studies" component={CaseStudiesPage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/privacy">
        <LegalPage title="Privacy Policy" content={["Your privacy is critical to us. We process data strictly for reputation management services.", "We do not sell your brand's data to third parties. All sentiment signals are encrypted."]} />
      </Route>
      <Route path="/terms">
        <LegalPage title="Terms of Service" content={["By using GrowthExa, you agree to our terms of reputation management and fair usage.", "Platform policies must be adhered to at all times."]} />
      </Route>
      <Route path="/about">
        <ContentPage title="About" color="slate" icon={Briefcase} subtitle="Enterprise tools for the boutique sector." sections={[{ title: "Our Mission", icon: Heart, content: "Democratizing high-level data for small businesses.", bullets: ["Trust", "Growth", "Scale"] }]} />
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
