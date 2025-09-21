import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, TrendingUp, TrendingDown, Plus, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { useState } from "react";

interface Token {
  symbol: string;
  name: string;
  balance: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export default function WalletWidget() {
  const [showAll, setShowAll] = useState(false);
  
  // TODO: Remove mock data
  const tokens: Token[] = [
    { symbol: "ETH", name: "اتریوم", balance: "2.45", value: "$4,127.50", change: "+5.2%", isPositive: true },
    { symbol: "BTC", name: "بیت کوین", balance: "0.1234", value: "$5,234.80", change: "+2.1%", isPositive: true },
    { symbol: "USDT", name: "تتر", balance: "1,500", value: "$1,500.00", change: "0.0%", isPositive: true },
    { symbol: "BNB", name: "بایننس کوین", balance: "8.5", value: "$2,125.75", change: "-1.3%", isPositive: false },
  ];

  const totalValue = "$12,988.05";
  const totalChange = "+3.7%";

  const displayedTokens = showAll ? tokens : tokens.slice(0, 2);

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 font-vazir">
            <Wallet className="w-5 h-5 text-primary" />
            کیف پول من
          </CardTitle>
          <Button size="icon" variant="ghost" data-testid="button-add-token">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-1">
          <div className="text-2xl font-bold" data-testid="text-total-value">{totalValue}</div>
          <div className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-500" data-testid="text-total-change">{totalChange}</span>
            <span className="text-sm text-muted-foreground">۲۴ ساعت گذشته</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {displayedTokens.map((token) => (
          <div 
            key={token.symbol} 
            className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover-elevate cursor-pointer"
            onClick={() => console.log(`Token selected: ${token.symbol}`)}
            data-testid={`item-token-${token.symbol.toLowerCase()}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{token.symbol}</span>
              </div>
              <div>
                <div className="font-medium text-sm" data-testid={`text-token-name-${token.symbol.toLowerCase()}`}>
                  {token.name}
                </div>
                <div className="text-xs text-muted-foreground" data-testid={`text-token-balance-${token.symbol.toLowerCase()}`}>
                  {token.balance} {token.symbol}
                </div>
              </div>
            </div>
            
            <div className="text-left">
              <div className="font-medium text-sm" data-testid={`text-token-value-${token.symbol.toLowerCase()}`}>
                {token.value}
              </div>
              <div className={`text-xs flex items-center gap-1 ${
                token.isPositive ? 'text-green-500' : 'text-red-500'
              }`}>
                {token.isPositive ? 
                  <TrendingUp className="w-3 h-3" /> : 
                  <TrendingDown className="w-3 h-3" />
                }
                <span data-testid={`text-token-change-${token.symbol.toLowerCase()}`}>{token.change}</span>
              </div>
            </div>
          </div>
        ))}

        {tokens.length > 2 && (
          <Button 
            variant="ghost" 
            className="w-full font-vazir"
            onClick={() => setShowAll(!showAll)}
            data-testid="button-show-all-tokens"
          >
            {showAll ? "کمتر" : `${tokens.length - 2} توکن بیشتر`}
          </Button>
        )}

        <div className="flex gap-2 pt-2">
          <Button className="flex-1 font-vazir gap-2" data-testid="button-send">
            <ArrowUpRight className="w-4 h-4" />
            ارسال
          </Button>
          <Button variant="outline" className="flex-1 font-vazir gap-2" data-testid="button-receive">
            <ArrowDownLeft className="w-4 h-4" />
            دریافت
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}