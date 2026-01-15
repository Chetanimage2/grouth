import { Link } from "wouter";
import { NavigationSidebar } from "./NavigationSidebar";
import { ContactDialog } from "./ContactDialog";
import { Button } from "@/components/ui/button";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail,
  ExternalLink
} from "lucide-react";

export function TopNavbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">G</div>
            <span className="text-xl font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#marketplace" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">E-commerce</a>
            <a href="#sentiment" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Reputation</a>
            <a href="#ecosystem" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Affiliate</a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">About</a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <ContactDialog>
              <Button size="sm" className="rounded-full px-5 h-9">Audit My Brand</Button>
            </ContactDialog>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">G</div>
              <span className="text-xl font-bold font-display tracking-tight text-slate-900">GrowthExa</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Empowering boutique e-commerce brands with enterprise-grade reputation management and sentiment analysis tools.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-primary hover:bg-slate-100 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-primary hover:bg-slate-100 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-50 text-slate-400 hover:text-primary hover:bg-slate-100 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6">Services</h3>
            <ul className="space-y-4">
              <li><a href="#marketplace" className="text-sm text-slate-500 hover:text-primary transition-colors">Marketplace Optimization</a></li>
              <li><a href="#sentiment" className="text-sm text-slate-500 hover:text-primary transition-colors">Sentiment Analysis</a></li>
              <li><a href="#brand-safety" className="text-sm text-slate-500 hover:text-primary transition-colors">Brand Safety</a></li>
              <li><a href="#details" className="text-sm text-slate-500 hover:text-primary transition-colors">Growth Ecosystem</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6">Company</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6">Stay Updated</h3>
            <p className="text-sm text-slate-500 mb-4">Get the latest insights on e-commerce reputation.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm h-9 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Button size="sm" className="rounded-lg h-9">Join</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} GrowthExa. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-slate-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-slate-400 hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-slate-400 hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
