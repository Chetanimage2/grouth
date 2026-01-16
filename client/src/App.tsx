import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { PageLayout } from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Globe, Star, Zap, MessageSquare, TrendingUp, Users, Briefcase, Lock, FileText, Heart, ShieldAlert, BadgeCheck, Search, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContentPage = ({ title, subtitle, icon: Icon, color, sections, sidebarItems, sidebarTitle }: any) => (
  <PageLayout sidebarItems={sidebarItems} sidebarTitle={sidebarTitle}>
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
        <div key={i} id={section.id} className="p-10 rounded-[32px] border-2 border-slate-200 bg-slate-50/30">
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

const CaseStudiesPage = () => {
  const items = [
    { id: "results", label: "Client Results", icon: TrendingUp },
    { id: "industry", label: "By Industry", icon: Globe },
    { id: "metrics", label: "Performance Metrics", icon: BarChart3 }
  ];
  return (
    <PageLayout sidebarItems={items} sidebarTitle="Success Hub">
      <div id="results" className="mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Case Studies</h1>
        <p className="text-slate-500 max-w-xl">Real results from boutique brands.</p>
      </div>
      <div className="grid gap-12">
        {[
          { title: "Lumina Beauty Expansion", result: "+45% Revenue", desc: "Buy box defense strategy." },
          { title: "Evergreen Global Launch", result: "92% Sentiment", desc: "Multi-market reputation scaling." }
        ].map((caseStudy, i) => (
          <div key={i} className="group p-8 rounded-[32px] border-2 border-slate-200 bg-white hover:shadow-xl transition-all">
            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{caseStudy.title}</h3>
            <p className="text-sm text-slate-500 mb-6">{caseStudy.desc}</p>
            <div className="flex justify-between items-center pt-6 border-t-2 border-slate-100">
              <span className="text-blue-600 font-bold">{caseStudy.result}</span>
              <Button variant="ghost" size="sm" className="font-bold">View <ArrowRight size={14} /></Button>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

const CareersPage = () => {
  const items = [
    { id: "openings", label: "Open Roles", icon: Briefcase },
    { id: "culture", label: "Our Culture", icon: Heart },
    { id: "perks", label: "Perks & Benefits", icon: Zap }
  ];
  return (
    <PageLayout sidebarItems={items} sidebarTitle="Talent Portal">
      <div id="openings" className="mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Careers</h1>
        <p className="text-slate-500">Build the future of brand trust.</p>
      </div>
      <div className="space-y-6">
        {[
          { role: "Senior Frontend Engineer", dept: "Engineering" },
          { role: "Reputation Strategist", dept: "Strategy" }
        ].map((job, i) => (
          <div key={i} className="p-6 rounded-[24px] border-2 border-slate-200 bg-slate-50/50 flex justify-between items-center group">
            <div>
              <h3 className="font-bold text-slate-900">{job.role}</h3>
              <p className="text-xs text-slate-500">{job.dept}</p>
            </div>
            <Button size="sm" variant="outline" className="rounded-xl font-bold text-xs">Apply</Button>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

const LegalPage = ({ title, content, sidebarItems, sidebarTitle }: any) => (
  <PageLayout sidebarItems={sidebarItems} sidebarTitle={sidebarTitle}>
    <div className="max-w-none">
      <h1 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">{title}</h1>
      <div className="space-y-12">
        {content.map((section: any, i: number) => (
          <div key={i} id={section.id} className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{section.title}</h2>
            <p className="text-slate-600 leading-relaxed text-sm">{section.text}</p>
          </div>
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
        <ContentPage 
          title="E-commerce" 
          color="blue" 
          icon={Globe} 
          sidebarTitle="Store Ops"
          sidebarItems={[{id:"buybox",label:"Buy Box",icon:Lock},{id:"inventory",label:"Inventory",icon:Database}]}
          subtitle="Strategic optimization for boutique retailers." 
          sections={[
            { id: "buybox", title: "Buy Box Defense", icon: ShieldAlert, content: "Maintain your revenue share.", bullets: ["Automation", "Alerts"] },
            { id: "inventory", title: "Inventory Integrity", icon: Search, content: "Protect supply chain value.", bullets: ["Monitoring", "Compliance"] }
          ]} 
        />
      </Route>
      <Route path="/reputation">
        <ContentPage 
          title="Reputation" 
          color="orange" 
          icon={MessageSquare} 
          sidebarTitle="Narrative"
          sidebarItems={[{id:"sentiment",label:"Sentiment",icon:Zap},{id:"proof",label:"Social Proof",icon:BadgeCheck}]}
          subtitle="Protect your brand narrative." 
          sections={[
            { id: "sentiment", title: "Sentiment Engine", icon: Zap, content: "AI processes billions of signals.", bullets: ["Real-time", "Accurate"] },
            { id: "proof", title: "Social Proof", icon: Users, content: "Curate authentic feedback.", bullets: ["Verification", "Aggregation"] }
          ]} 
        />
      </Route>
      <Route path="/affiliate">
        <ContentPage 
          title="Affiliate" 
          color="purple" 
          icon={Users} 
          sidebarTitle="Partner Hub"
          sidebarItems={[{id:"compliance",label:"Compliance",icon:FileText},{id:"fraud",label:"Fraud",icon:ShieldCheck}]}
          subtitle="Consistency across partner network." 
          sections={[
            { id: "compliance", title: "Creator Compliance", icon: FileText, content: "Aesthetic integrity.", bullets: ["Visual AI", "Tracking"] },
            { id: "fraud", title: "Fraud Prevention", icon: Lock, content: "Identify coupon hijacking.", bullets: ["Protection", "Margins"] }
          ]} 
        />
      </Route>
      <Route path="/case-studies" component={CaseStudiesPage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/privacy">
        <LegalPage 
          title="Privacy Policy" 
          sidebarTitle="Legal"
          sidebarItems={[{id:"collection",label:"Data Collection",icon:Database},{id:"usage",label:"Data Usage",icon:ShieldCheck}]}
          content={[
            { id: "collection", title: "Data Collection", text: "We collect only the necessary sentiment data to protect your brand." },
            { id: "usage", title: "Data Usage", text: "We do not sell data to third parties. All signals are encrypted." }
          ]} 
        />
      </Route>
      <Route path="/terms">
        <LegalPage 
          title="Terms of Service" 
          sidebarTitle="Legal"
          sidebarItems={[{id:"usage",label:"Fair Usage",icon:Star},{id:"liability",label:"Liability",icon:ShieldAlert}]}
          content={[
            { id: "usage", title: "Fair Usage", text: "Users must adhere to platform TOS while using our tools." },
            { id: "liability", title: "Liability", text: "GrowthExa is not responsible for platform-specific penalties." }
          ]} 
        />
      </Route>
      <Route path="/about">
        <ContentPage 
          title="About" 
          color="slate" 
          icon={Briefcase} 
          sidebarTitle="GrowthExa"
          sidebarItems={[{id:"mission",label:"Our Mission",icon:Heart},{id:"ai",label:"Proprietary AI",icon:Zap}]}
          subtitle="Enterprise tools for boutiques." 
          sections={[
            { id: "mission", title: "Our Mission", icon: Heart, content: "Scaling the next generation.", bullets: ["Trust", "Scale"] },
            { id: "ai", title: "Proprietary AI", icon: Zap, content: "Custom retail NLP models.", bullets: ["Precision", "Data"] }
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
