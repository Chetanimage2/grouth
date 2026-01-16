import { Link as ScrollLink } from "react-scroll";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LayoutDashboard, Star, ShieldCheck, Activity, BarChart3, HelpCircle, Briefcase, Zap } from "lucide-react";

interface NavigationSidebarProps {
  className?: string;
}

const navItems = [
  { id: "hero", label: "Overview", icon: LayoutDashboard },
  { id: "marketplace", label: "Marketplace Optimization", icon: Activity },
  { id: "sentiment", label: "Sentiment Analysis", icon: BarChart3 },
  { id: "ecosystem", label: "Growth Ecosystem", icon: Zap },
  { id: "details", label: "Mastery Details", icon: Briefcase },
  { id: "brand-safety", label: "Brand Safety", icon: ShieldCheck },
  { id: "faq", label: "Reputation FAQ", icon: HelpCircle },
];

export function NavigationSidebar({ className }: NavigationSidebarProps) {
  return (
    <div className={cn("h-fit w-full", className)}>
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-[40px] shadow-2xl border-2 border-slate-200 overflow-hidden"
      >
        <div className="p-10 bg-slate-50 border-b-2 border-slate-200">
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Management Hub</h2>
          <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Active Monitoring</p>
        </div>
        
        <nav className="p-6 space-y-3">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              activeClass="bg-blue-50 text-blue-600 font-bold border-blue-100"
              className="flex items-center gap-4 px-6 py-5 rounded-[24px] text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-2 border-transparent transition-all cursor-pointer group select-none"
            >
              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>{item.label}</span>
            </ScrollLink>
          ))}
        </nav>

        <div className="p-8 mt-4 bg-slate-50 border-t-2 border-slate-200">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-green-500 shadow-sm shadow-green-200 animate-pulse" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-time System Live</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
