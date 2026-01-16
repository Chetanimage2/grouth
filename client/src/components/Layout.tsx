import { Link, useLocation } from "wouter";
import { ContactDialog } from "./ContactDialog";
import { Button } from "@/components/ui/button";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Menu,
  X
} from "lucide-react";
import { useState, ReactNode, useEffect } from "react";
import { NavigationSidebar } from "./NavigationSidebar";

interface LayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  sidebarItems?: any[];
  sidebarTitle?: string;
}

export function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

export function TopNavbar() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/ecommerce", label: "E-commerce" },
    { href: "/reputation", label: "Reputation" },
    { href: "/affiliate", label: "Affiliate" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-md shadow-blue-100 group-hover:scale-105 transition-transform">G</div>
            <span className="text-lg font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`text-xs font-semibold tracking-wide uppercase transition-colors ${location === link.href ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ContactDialog>
              <Button size="sm" className="rounded-full px-6 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs">Audit My Brand</Button>
            </ContactDialog>
          </div>

          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white p-4 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="block text-sm font-semibold text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <ContactDialog>
            <Button className="w-full rounded-lg h-12 bg-blue-600 font-bold text-sm" onClick={() => setIsMenuOpen(false)}>Audit My Brand</Button>
          </ContactDialog>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-slate-50 border-t border-slate-300 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base">G</div>
              <span className="text-lg font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Enterprise-grade reputation management and sentiment analysis tools for boutique e-commerce brands.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-xs mb-6 uppercase tracking-widest">Services</h3>
            <ul className="space-y-3">
              <li><Link href="/ecommerce" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Marketplace Optimization</Link></li>
              <li><Link href="/reputation" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Sentiment Analysis</Link></li>
              <li><Link href="/brand-safety" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Brand Safety</Link></li>
              <li><Link href="/ecommerce" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Growth Ecosystem</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-xs mb-6 uppercase tracking-widest">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">About Us</Link></li>
              <li><Link href="/case-studies" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Case Studies</Link></li>
              <li><Link href="/careers" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Careers</Link></li>
              <li><Link href="/about" className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-xs mb-6 uppercase tracking-widest">Newsletter</h3>
            <p className="text-sm text-slate-500 mb-4">Insights for scaling boutique brands.</p>
            <div className="flex gap-2 p-1 bg-white border border-slate-300 rounded-xl shadow-sm focus-within:border-blue-200 transition-all">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-transparent border-0 px-3 py-2 text-xs focus:outline-none"
              />
              <Button size="sm" className="rounded-lg bg-blue-600 hover:bg-blue-700 h-8 px-4 font-semibold text-xs">Join</Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-300 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-semibold text-slate-400">
            © {new Date().getFullYear()} GrowthExa. Scale with Trust.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Terms</Link>
            <a href="#" className="text-[10px] font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageLayout({ children, showSidebar = true, sidebarItems = [], sidebarTitle }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <ScrollToTop />
      <TopNavbar />
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {showSidebar && (
            <aside className="hidden lg:block lg:w-56 xl:w-64 shrink-0">
              <div className="sticky top-24">
                <NavigationSidebar items={sidebarItems} title={sidebarTitle} />
              </div>
            </aside>
          )}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
