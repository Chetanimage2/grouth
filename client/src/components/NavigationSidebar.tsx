import { Link as ScrollLink } from "react-scroll";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LayoutDashboard, Star, ShieldCheck, Activity, BarChart3, HelpCircle } from "lucide-react";

interface NavigationSidebarProps {
  className?: string;
}

const navItems = [
  { id: "hero", label: "Overview", icon: LayoutDashboard },
  { id: "marketplace", label: "Marketplace Optimization", icon: Activity },
  { id: "sentiment", label: "Sentiment Analysis", icon: BarChart3 },
  { id: "ecosystem", label: "Growth Ecosystem", icon: Star },
  { id: "details", label: "Mastery Details", icon: ShieldCheck },
  { id: "brand-safety", label: "Brand Safety", icon: ShieldCheck },
  { id: "faq", label: "Reputation FAQ", icon: HelpCircle },
];

export function NavigationSidebar({ className }: NavigationSidebarProps) {
  return (
    <div className={cn("sticky top-8 h-fit w-full", className)}>
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden"
      >
        <div className="p-6 bg-gradient-to-br from-primary/5 to-transparent border-b border-border/50">
          <h2 className="font-display font-bold text-lg text-primary">Management Hub</h2>
          <p className="text-xs text-muted-foreground mt-1">Quick Navigation</p>
        </div>
        
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              activeClass="bg-primary/10 text-primary font-medium shadow-sm"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer group select-none"
            >
              <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>{item.label}</span>
            </ScrollLink>
          ))}
        </nav>

        <div className="p-4 mt-2 bg-muted/30 border-t border-border/50">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">System Operational</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
