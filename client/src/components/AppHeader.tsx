import { Search, Bell, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function AppHeader() {
  const [searchValue, setSearchValue] = useState("");
  
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between p-4 max-w-md mx-auto">
        {/* Right side - Menu & Profile */}
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" data-testid="button-menu">
            <Menu className="w-5 h-5" />
          </Button>
          <Button size="icon" variant="ghost" data-testid="button-profile">
            <User className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Center - Title */}
        <div className="text-center">
          <h1 className="font-vazir font-bold text-lg text-primary">
            مرکز مینی اپ فارسی
          </h1>
        </div>
        
        {/* Left side - Search & Notifications */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Button size="icon" variant="ghost" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 text-xs bg-chart-2" data-testid="badge-notification-count">
                3
              </Badge>
            </Button>
          </div>
          <Button size="icon" variant="ghost" data-testid="button-search">
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="جستجوی اپ‌ها، توکن‌ها و کاربران..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pr-10 text-right"
            data-testid="input-search"
          />
        </div>
      </div>
    </header>
  );
}