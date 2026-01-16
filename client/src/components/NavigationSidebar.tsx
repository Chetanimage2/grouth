import { Link as ScrollLink } from "react-scroll";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LayoutDashboard, Star, ShieldCheck, Activity, BarChart3, HelpCircle, Briefcase, Zap } from "lucide-react";

interface NavigationSidebarProps {
  className?: string;
}

const navItems = [
  { id: "hero", label: "Overview", icon: LayoutDashboard },
  { id: "marketplace", label: "Optimization", icon: Activity },
  { id: "sentiment", label: "Sentiment", icon: BarChart3 },
  { id: "ecosystem", label: "Ecosystem", icon: Zap },
  { id: "details", label: "Mastery", icon: Briefcase },
  { id: "brand-safety", label: "Compliance", icon: ShieldCheck },
  { id: "faq", label: "Support FAQ", icon: HelpCircle },
];

export function NavigationSidebar({ className }: NavigationSidebarProps) {
  return (
    <div className={cn("h-fit w-full", className)}>
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden"
      >
        <div className="px-4 py-6 mb-2">
          <h2 className="font-display font-bold text-sm text-slate-900 tracking-tight uppercase">Management Hub</h2>
          <div className="h-0.5 w-8 bg-blue-600 mt-2 rounded-full" />
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="bg-blue-50 text-blue-600 font-semibold"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-[13px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all cursor-pointer group select-none"
            >
              <item.icon size={16} className="group-hover:text-blue-600 transition-colors" />
              <span>{item.label}</span>
            </ScrollLink>
          ))}
        </nav>

        <div className="px-4 py-6 mt-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100 w-fit">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Operational</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
