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
import { useState } from "react";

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
    <nav className="sticky top-0 z-50 w-full border-b-2 border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">G</div>
            <span className="text-2xl font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`text-sm font-bold transition-colors ${location === link.href ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ContactDialog>
              <Button size="lg" className="rounded-full px-8 h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold">Audit My Brand</Button>
            </ContactDialog>
          </div>

          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t-2 border-slate-100 bg-white p-4 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="block text-lg font-bold text-slate-700 py-2 px-4 rounded-xl hover:bg-slate-50"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <ContactDialog>
            <Button className="w-full rounded-xl h-14 bg-blue-600 font-bold" onClick={() => setIsMenuOpen(false)}>Audit My Brand</Button>
          </ContactDialog>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-slate-50 border-t-2 border-slate-200 pt-20 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">G</div>
              <span className="text-2xl font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
            </Link>
            <p className="text-slate-500 text-base leading-relaxed">
              Empowering boutique e-commerce brands with enterprise-grade reputation management and sentiment analysis tools.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-lg mb-8 uppercase tracking-widest">Services</h3>
            <ul className="space-y-4">
              {['Marketplace Optimization', 'Sentiment Analysis', 'Brand Safety', 'Growth Ecosystem'].map((item) => (
                <li key={item}><Link href="/" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-lg mb-8 uppercase tracking-widest">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">About Us</Link></li>
              <li><Link href="/case-studies" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">Case Studies</Link></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 font-medium transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 text-lg mb-8 uppercase tracking-widest">Newsletter</h3>
            <p className="text-slate-500 mb-6">Get the latest insights on e-commerce reputation.</p>
            <div className="flex gap-2 p-1 bg-white border-2 border-slate-200 rounded-2xl shadow-sm focus-within:border-blue-200 transition-all">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-transparent border-0 px-4 py-3 text-sm focus:outline-none"
              />
              <Button size="sm" className="rounded-xl bg-blue-600 hover:bg-blue-700 h-10 px-6 font-bold">Join</Button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t-2 border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-bold text-slate-400">
            © {new Date().getFullYear()} GrowthExa. Built for scaling brands.
          </p>
          <div className="flex gap-10">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
