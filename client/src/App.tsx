import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import { TopNavbar, Footer } from "@/components/Layout";

// Dummy Page Component
const DummyPage = ({ title }: { title: string }) => (
  <div className="min-h-screen bg-white flex flex-col">
    <TopNavbar />
    <main className="flex-1 max-w-7xl mx-auto px-4 py-20 w-full text-center">
      <h1 className="text-6xl font-bold text-slate-900 mb-8">{title}</h1>
      <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
        This is a placeholder for the {title.toLowerCase()} page. In a real application, this would contain detailed information about our strategies, tools, and success stories related to {title.toLowerCase()} for boutique brands.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-8 border-2 border-slate-200 rounded-3xl text-left bg-slate-50">
            <div className="w-12 h-12 bg-blue-600 rounded-xl mb-6 shadow-lg shadow-blue-100" />
            <h3 className="text-xl font-bold mb-4 text-slate-900">Strategy Module {i}</h3>
            <p className="text-slate-500 text-sm">Implementing advanced reputation scaling techniques for modern marketplaces.</p>
          </div>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ecommerce">
        <DummyPage title="E-commerce Optimization" />
      </Route>
      <Route path="/reputation">
        <DummyPage title="Reputation Management" />
      </Route>
      <Route path="/affiliate">
        <DummyPage title="Affiliate Protection" />
      </Route>
      <Route path="/about">
        <DummyPage title="About GrowthExa" />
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
