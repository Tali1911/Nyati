import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import nyatiLogo from "@/assets/nyati-logo.png";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function LandingHeader() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/exchange", label: "Exchange" },
    { path: "/wallet", label: "Wallet" },
    { path: "/kyc", label: "KYC" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={nyatiLogo} alt="Nyati Logo" className="w-10 h-10" />
          <span className="font-display text-xl font-semibold">
            Nyati<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <div className="pill-nav">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`pill-nav-item ${isActive(item.path) ? 'active' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Desktop User Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm" className="rounded-full gap-2">
            <User className="w-4 h-4" />
            demo
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="sm" className="p-2">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col gap-8 mt-8">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      isActive(item.path)
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="border-t border-border pt-6 flex flex-col gap-3">
                <Button variant="outline" className="w-full rounded-full gap-2 justify-center">
                  <User className="w-4 h-4" />
                  demo
                </Button>
                <Button variant="ghost" className="w-full gap-2 text-muted-foreground justify-center">
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
