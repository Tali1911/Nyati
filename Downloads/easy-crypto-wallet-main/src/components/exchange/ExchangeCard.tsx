import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet, RefreshCw, ArrowDownUp, ArrowRight, Phone, Shield } from "lucide-react";

const USDT_RATE = 130.35; // 1 USDT = 130.35 KES

export function ExchangeCard() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const balance = 125.50; // Mock balance

  const calculateReceive = () => {
    const value = parseFloat(amount) || 0;
    if (activeTab === "buy") {
      // Pay KES, receive USDT
      return (value / USDT_RATE).toFixed(2);
    } else {
      // Pay USDT, receive KES
      return (value * USDT_RATE).toFixed(0);
    }
  };

  const handleMaxClick = () => {
    if (activeTab === "sell") {
      setAmount(balance.toString());
    }
  };

  return (
    <Card className="border border-border card-shadow">
      <CardContent className="p-6">
        {/* Balance Header */}
        <div className="flex items-center justify-between mb-4 p-3 bg-muted/50 rounded-xl">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Your Balance</span>
          </div>
          <span className="text-primary font-semibold">{balance.toFixed(2)} USDT</span>
        </div>

        {/* Security & Refresh */}
        <div className="flex items-center justify-between mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3" />
            <span>Secured by Celo</span>
          </div>
          <button className="flex items-center gap-1 hover:text-foreground transition-colors">
            <RefreshCw className="w-3 h-3" />
            <span>Refresh rates</span>
          </button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "buy" | "sell")} className="mb-6">
          <TabsList className="grid w-full grid-cols-2 bg-muted/50 rounded-xl p-1">
            <TabsTrigger 
              value="buy" 
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Buy USDT
            </TabsTrigger>
            <TabsTrigger 
              value="sell"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              Sell USDT
            </TabsTrigger>
          </TabsList>

          {/* Buy Tab */}
          <TabsContent value="buy" className="mt-6 space-y-4">
            {/* Phone Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                M-Pesa Number (to pay from)
              </Label>
              <Input
                type="tel"
                placeholder="+254 7XX XXX XXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-12 bg-muted/30"
              />
            </div>

            {/* Wallet Address */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm">
                <Wallet className="w-4 h-4 text-muted-foreground" />
                Receive to Wallet Address (optional)
              </Label>
              <Input
                type="text"
                placeholder="0x... (optional)"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="h-12 bg-muted/30 font-mono text-sm"
              />
            </div>

            {/* You Pay */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">You Pay</Label>
                <span className="text-sm text-primary">1 USDT = {USDT_RATE} KES</span>
              </div>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-14 text-lg pr-16 bg-muted/30"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-muted rounded-md text-sm font-medium">
                  KES
                </div>
              </div>
            </div>

            {/* Swap Icon */}
            <div className="flex justify-center py-2">
              <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
                <ArrowDownUp className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            {/* You Receive */}
            <div className="space-y-2">
              <Label className="text-sm">You Receive</Label>
              <div className="relative">
                <Input
                  type="text"
                  readOnly
                  value={calculateReceive()}
                  className="h-14 text-lg pr-16 bg-primary/5 border-primary/20 text-primary"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-muted rounded-md text-sm font-medium">
                  USDT
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button className="w-full h-14 text-lg rounded-xl glow-primary mt-4">
              Buy USDT <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </TabsContent>

          {/* Sell Tab */}
          <TabsContent value="sell" className="mt-6 space-y-4">
            {/* Phone Number */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                Receive KES on M-Pesa
              </Label>
              <Input
                type="tel"
                placeholder="+254 7XX XXX XXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-12 bg-muted/30"
              />
            </div>

            {/* Wallet Address */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-sm">
                <Wallet className="w-4 h-4 text-muted-foreground" />
                Send from Wallet Address (optional)
              </Label>
              <Input
                type="text"
                placeholder="0x... (optional)"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="h-12 bg-muted/30 font-mono text-sm"
              />
            </div>

            {/* You Send */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">You Send</Label>
                <span className="text-sm text-primary">1 USDT = {USDT_RATE} KES</span>
              </div>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-14 text-lg pr-28 bg-muted/30"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <button 
                    onClick={handleMaxClick}
                    className="text-xs text-primary font-medium hover:underline"
                  >
                    MAX
                  </button>
                  <div className="px-3 py-1 bg-muted rounded-md text-sm font-medium">
                    USDT
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Available: {balance.toFixed(2)} USDT
              </p>
            </div>

            {/* Swap Icon */}
            <div className="flex justify-center py-2">
              <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
                <ArrowDownUp className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            {/* You Receive */}
            <div className="space-y-2">
              <Label className="text-sm">You Receive</Label>
              <div className="relative">
                <Input
                  type="text"
                  readOnly
                  value={calculateReceive()}
                  className="h-14 text-lg pr-16 bg-nyati-green-light border-nyati-green/20 text-nyati-green"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-muted rounded-md text-sm font-medium">
                  KES
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button className="w-full h-14 text-lg rounded-xl glow-primary mt-4">
              Sell USDT for KES <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
