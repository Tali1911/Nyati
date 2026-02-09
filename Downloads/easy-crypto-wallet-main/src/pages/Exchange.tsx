import { LandingLayout } from "@/components/layout/LandingLayout";
import { ExchangeCard } from "@/components/exchange/ExchangeCard";
import { Badge } from "@/components/ui/badge";
import { Shield } from "lucide-react";

const Exchange = () => {
  return (
    <LandingLayout>
      <div className="container mx-auto px-4 py-8 md:py-16 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Exchange <span className="text-primary">USDT</span> & <span className="text-nyati-green">KES</span>
          </h1>
          <p className="text-muted-foreground mb-6">
            Convert between M-Pesa and USDT instantly, or transfer crypto wallet-to-wallet
          </p>
          
          {/* No Account Badge */}
          <Badge variant="outline" className="px-5 py-2.5 rounded-full border-primary/30 bg-primary/5">
            <Shield className="w-4 h-4 mr-2 text-primary" />
            <span className="text-primary font-medium">No account required</span>
            <span className="text-muted-foreground ml-1">for exchanges up to</span>
            <span className="text-primary font-semibold ml-1">$10,000</span>
          </Badge>
        </div>

        {/* Exchange Card */}
        <div className="max-w-lg mx-auto">
          <ExchangeCard />
        </div>
      </div>
    </LandingLayout>
  );
};

export default Exchange;
