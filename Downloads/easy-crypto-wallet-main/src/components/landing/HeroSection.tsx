import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Wallet, Shield, Zap, TrendingUp } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        {/* Now Live Badge */}
        <Badge variant="outline" className="mb-8 px-4 py-2 rounded-full border-primary/30 bg-primary/5">
          <span className="w-2 h-2 rounded-full bg-primary mr-2 inline-block animate-pulse"></span>
          <span className="text-primary font-medium">Now Live</span>
        </Badge>

        {/* Main Heading */}
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          The Future of<br />
          <span className="text-nyati-amber">Digital Money</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
          For individuals and businesses. Seamlessly convert between M-Pesa and Crypto.
        </p>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          Instant. Secure. Zero hidden fees.
        </p>

        {/* No Account Badge */}
        <Badge variant="outline" className="mb-10 px-6 py-3 rounded-full border-primary/30 bg-primary/5 text-base">
          <Shield className="w-4 h-4 mr-2 text-primary" />
          <span className="text-primary font-medium">No account required</span>
          <span className="text-muted-foreground ml-1">for exchanges up to</span>
          <span className="text-primary font-semibold ml-1">$10,000</span>
        </Badge>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link to="/exchange">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full glow-primary">
              Start Trading <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Link to="/wallet">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full">
              <Wallet className="w-5 h-5 mr-2" />
              Nyati Wallet
            </Button>
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="icon-container-amber">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="text-muted-foreground">Bank-Grade Security</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="icon-container-green">
              <Zap className="w-5 h-5 text-nyati-teal" />
            </div>
            <span className="text-muted-foreground">Instant Transfers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="icon-container-purple">
              <TrendingUp className="w-5 h-5 text-nyati-purple" />
            </div>
            <span className="text-muted-foreground">Best Rates</span>
          </div>
        </div>
      </div>
    </section>
  );
}
