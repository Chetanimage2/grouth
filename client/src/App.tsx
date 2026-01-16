import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { PageLayout } from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Globe, Star, Zap, MessageSquare, TrendingUp, Users, Briefcase, Lock, FileText, Heart, ShieldAlert, BadgeCheck, Search, Database, Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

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
  const [selectedStudy, setSelectedStudy] = useState<any>(null);
  const items = [
    { id: "results", label: "Client Results", icon: TrendingUp },
    { id: "industry", label: "By Industry", icon: Globe },
    { id: "metrics", label: "Performance Metrics", icon: BarChart3 }
  ];

  const studies = [
    { 
      id: "lumina",
      title: "Lumina Beauty Expansion", 
      result: "+45% Revenue", 
      desc: "Buy box defense strategy for high-end skincare.",
      content: "Lumina Beauty faced aggressive grey-market sellers. Our automated IP enforcement protocols successfully removed 98% of unauthorized listings within the first month.",
      stats: ["98% IP Protection", "45% Revenue Lift", "2.1x Conversion"]
    },
    { 
      id: "evergreen",
      title: "Evergreen Global Launch", 
      result: "92% Sentiment", 
      desc: "Multi-market reputation scaling across EU and US.",
      content: "Evergreen needed a unified voice. Our multi-language sentiment engine synchronized responses across 5 languages, maintaining a 4.8+ rating globally.",
      stats: ["5 Languages", "92% Sentiment", "4.8 Global Rating"]
    }
  ];

  if (selectedStudy) {
    return (
      <PageLayout sidebarItems={items} sidebarTitle="Success Hub">
        <Button variant="ghost" onClick={() => setSelectedStudy(null)} className="mb-8 font-bold">
          <ArrowRight className="mr-2 rotate-180" size={14} /> Back to Results
        </Button>
        <div className="space-y-8">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{selectedStudy.title}</h1>
          <p className="text-xl text-slate-500 leading-relaxed">{selectedStudy.content}</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {selectedStudy.stats.map((stat: string, i: number) => (
              <div key={i} className="p-6 rounded-3xl bg-blue-50 border-2 border-blue-100 text-center">
                <p className="text-xl font-bold text-blue-600">{stat}</p>
              </div>
            ))}
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout sidebarItems={items} sidebarTitle="Success Hub">
      <div id="results" className="mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Case Studies</h1>
        <p className="text-slate-500 max-w-xl font-medium">Real results from boutique brands engineering success with GrowthExa.</p>
      </div>
      <div className="grid gap-8">
        {studies.map((caseStudy, i) => (
          <div key={i} className="group p-8 rounded-[32px] border-2 border-slate-200 bg-white hover:shadow-xl transition-all">
            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{caseStudy.title}</h3>
            <p className="text-sm text-slate-500 mb-6">{caseStudy.desc}</p>
            <div className="flex justify-between items-center pt-6 border-t-2 border-slate-100">
              <span className="text-blue-600 font-bold">{caseStudy.result}</span>
              <Button onClick={() => setSelectedStudy(caseStudy)} variant="ghost" size="sm" className="font-bold">View Detailed Analysis <ArrowRight size={14} className="ml-1" /></Button>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
};

const AboutPage = () => {
  const items = [
    { id: "mission", label: "Our Mission", icon: Heart },
    { id: "team", label: "Executive Team", icon: Users },
    { id: "ai", label: "AI Infrastructure", icon: Zap }
  ];
  return (
    <PageLayout sidebarItems={items} sidebarTitle="GrowthExa">
      <div id="mission" className="mb-20">
        <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight leading-none">About GrowthExa</h1>
        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed mb-10 font-medium">
          We combine boutique white-glove service with enterprise AI to protect the world's most promising e-commerce brands.
        </p>
        <div className="p-10 rounded-[32px] bg-slate-900 text-white relative overflow-hidden border-2 border-slate-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
          <h2 className="text-2xl font-bold mb-4 relative z-10">Our Mission</h2>
          <p className="text-slate-400 relative z-10 leading-relaxed text-sm">
            To democratize high-level reputation tools, giving independent retailers the same defensive capabilities as global conglomerates. We believe in authenticity, data precision, and sustainable scaling through trust.
          </p>
        </div>
      </div>

      <div id="team" className="mb-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Executive Leadership</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {[
            { name: "Marcus Thorne", role: "CEO & Founder", bio: "Former VP of Brand Strategy at Sephora.", img: "https://i.pravatar.cc/150?u=marcus" },
            { name: "Sarah Chen", role: "Chief Data Officer", bio: "NLP specialist with 12+ years in retail AI.", img: "https://i.pravatar.cc/150?u=sarah" },
            { name: "Jameson Blake", role: "Head of Strategy", bio: "Ex-Amazon policy enforcement lead.", img: "https://i.pravatar.cc/150?u=jameson" },
            { name: "Elena Rossi", role: "Customer Success", bio: "Advocate for luxury brand integrity.", img: "https://i.pravatar.cc/150?u=elena" }
          ].map((member, i) => (
            <div key={i} className="p-8 rounded-[32px] border-2 border-slate-200 bg-white group hover:border-blue-200 transition-all">
              <img src={member.img} className="w-16 h-16 rounded-2xl mb-6 shadow-lg grayscale group-hover:grayscale-0 transition-all" alt={member.name} />
              <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
              <p className="text-blue-600 text-xs font-bold mb-4">{member.role}</p>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="ai" className="p-10 rounded-[32px] border-2 border-slate-200 bg-slate-50/50">
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-100"><Zap size={20} /></div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Proprietary AI Engine</h2>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">
          Our core infrastructure is built on custom deep-learning models specifically trained on retail sentiment patterns. Unlike generic AI, we understand the nuances of boutique customer feedback.
        </p>
      </div>
    </PageLayout>
  );
};

const ContactPage = () => {
  const items = [
    { id: "direct", label: "Contact Info", icon: Phone },
    { id: "location", label: "Headquarters", icon: MapPin },
    { id: "social", label: "Follow Us", icon: Github }
  ];
  return (
    <PageLayout sidebarItems={items} sidebarTitle="Connect">
      <div id="direct" className="mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight leading-none">Contact Us</h1>
        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed mb-10 font-medium">
          Ready to scale with trust? Our strategists are standing by to audit your brand.
        </p>
        <div className="grid gap-6">
          <div className="p-8 rounded-[32px] border-2 border-slate-200 bg-white flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border-2 border-blue-100"><Mail size={20} /></div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
              <p className="text-lg font-bold text-slate-900">strategist@growthexa.com</p>
            </div>
          </div>
          <div className="p-8 rounded-[32px] border-2 border-slate-200 bg-white flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center border-2 border-green-100"><Phone size={20} /></div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
              <p className="text-lg font-bold text-slate-900">+1 (800) GROWTH-EXA</p>
            </div>
          </div>
        </div>
      </div>

      <div id="location" className="p-10 rounded-[32px] border-2 border-slate-200 bg-slate-50/50">
        <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-6"><MapPin size={20} /></div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Global Headquarters</h2>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">
          77 Tech Corridor, Building B<br />
          London, EC2A 4NE<br />
          United Kingdom
        </p>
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
        <p className="text-slate-500 font-medium">Build the future of brand trust with our remote-first team.</p>
      </div>
      <div className="space-y-6">
        {[
          { role: "Senior Frontend Engineer", dept: "Engineering", type: "Remote" },
          { role: "Reputation Strategist", dept: "Strategy", type: "London/Remote" },
          { role: "NLP Data Scientist", dept: "AI Lab", type: "Remote" }
        ].map((job, i) => (
          <div key={i} className="p-8 rounded-[32px] border-2 border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between sm:items-center group hover:bg-white hover:border-blue-200 transition-all gap-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{job.role}</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{job.dept} • {job.type}</p>
            </div>
            <Button size="lg" variant="outline" className="rounded-2xl font-bold text-sm px-8">Apply Position</Button>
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
            <p className="text-slate-600 leading-relaxed text-sm font-medium">{section.text}</p>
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
          subtitle="Strategic optimization for boutique retailers on global marketplaces." 
          sections={[
            { id: "buybox", title: "Buy Box Defense", icon: ShieldAlert, content: "Aggressive removal of grey-market hijackers to protect your primary revenue stream.", bullets: ["Real-time Detection", "Automated Removal"] },
            { id: "inventory", title: "Inventory Integrity", icon: Search, content: "Ensuring your supply chain data matches platform expectations perfectly.", bullets: ["Compliance Tracking", "Stock Sentiment"] }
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
          subtitle="Enterprise sentiment defense for boutique narrative control." 
          sections={[
            { id: "sentiment", title: "Sentiment Engine", icon: Zap, content: "Our custom NLP processes billions of signals to identify and neutralize attacks.", bullets: ["Emotion Indexing", "Anomaly Alerts"] },
            { id: "proof", title: "Social Proof", icon: Users, content: "Curating a deep library of authentic, verified customer feedback.", bullets: ["Proof Harvesting", "Buyer Validation"] }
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
          subtitle="Maintaining aesthetic integrity across your entire creator network." 
          sections={[
            { id: "compliance", title: "Creator Compliance", icon: FileText, content: "Visual AI ensures influencers represent your brand's luxury aesthetic perfectly.", bullets: ["Visual Compliance", "Tag Tracking"] },
            { id: "fraud", title: "Fraud Prevention", icon: Lock, content: "Identifying coupon hijacking and bot-driven commissions in real-time.", bullets: ["Margin Shield", "Bot Filtering"] }
          ]} 
        />
      </Route>
      <Route path="/case-studies" component={CaseStudiesPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy">
        <LegalPage 
          title="Privacy Policy" 
          sidebarTitle="Legal"
          sidebarItems={[{id:"collection",label:"Data Collection",icon:Database},{id:"usage",label:"Data Usage",icon:ShieldCheck}]}
          content={[
            { id: "collection", title: "Data Collection", text: "We collect only necessary sentiment signals. All brand data is encrypted at rest and in transit." },
            { id: "usage", title: "Data Usage", text: "Your brand's data is never sold. It is used exclusively to train your custom reputation model." }
          ]} 
        />
      </Route>
      <Route path="/terms">
        <LegalPage 
          title="Terms of Service" 
          sidebarTitle="Legal"
          sidebarItems={[{id:"usage",label:"Fair Usage",icon:Star},{id:"liability",label:"Liability",icon:ShieldAlert}]}
          content={[
            { id: "usage", title: "Fair Usage", text: "GrowthExa must be used in accordance with platform policies. No malicious counter-attacks permitted." },
            { id: "liability", title: "Liability", text: "Users are responsible for their final response decisions. GrowthExa provides strategy suggestions." }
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
