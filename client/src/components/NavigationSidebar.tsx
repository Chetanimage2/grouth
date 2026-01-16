import { Link as ScrollLink } from "react-scroll";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface NavigationSidebarProps {
  className?: string;
  items: NavItem[];
  title?: string;
}

export function NavigationSidebar({ className, items, title = "Management Hub" }: NavigationSidebarProps) {
  return (
    <div className={cn("h-fit w-full", className)}>
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden border-2 border-slate-300 rounded-[40px] bg-white p-3"
      >
        <div className="px-6 py-8 mb-2">
          <h2 className="font-display font-bold text-base text-slate-900 tracking-tight uppercase">{title}</h2>
          <div className="h-1 w-10 bg-blue-600 mt-3 rounded-full" />
        </div>
        
        <nav className="space-y-2 p-2">
          {items.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="bg-blue-50 text-blue-600 font-bold border-2 border-blue-100 shadow-sm"
              className="flex items-center gap-4 px-6 py-4 rounded-[24px] text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-2 border-transparent transition-all cursor-pointer group select-none"
            >
              <item.icon size={18} className="group-hover:text-blue-600 transition-colors" />
              <span>{item.label}</span>
            </ScrollLink>
          ))}
        </nav>

        <div className="px-6 py-8 mt-4 border-t-2 border-slate-100">
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50 border-2 border-slate-200 w-fit">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Live</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
