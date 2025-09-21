import { Home, Search, Wallet, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function BottomNavigation() {
  const [activeTab, setActiveTab] = useState("home");

  const navItems = [
    { id: "home", icon: Home, label: "خانه", testId: "nav-home" },
    { id: "explore", icon: Search, label: "کشف", testId: "nav-explore" },
    { id: "wallet", icon: Wallet, label: "کیف پول", testId: "nav-wallet", badge: "2" },
    { id: "social", icon: Users, label: "اجتماعی", testId: "nav-social" },
    { id: "settings", icon: Settings, label: "تنظیمات", testId: "nav-settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={`flex flex-col items-center gap-1 p-2 min-h-[60px] relative ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
              onClick={() => {
                setActiveTab(item.id);
                console.log(`${item.label} tab selected`);
              }}
              data-testid={item.testId}
            >
              <div className="relative">
                <IconComponent className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                {item.badge && (
                  <Badge className="absolute -top-2 -left-2 w-4 h-4 p-0 text-xs bg-chart-2" data-testid={`badge-${item.id}`}>
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-vazir">{item.label}</span>
              {isActive && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
              )}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}