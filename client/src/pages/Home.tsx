import AppHeader from "@/components/AppHeader";
import BottomNavigation from "@/components/BottomNavigation";
import CategorySection from "@/components/CategorySection";
import AppCard from "@/components/AppCard";
import WalletWidget from "@/components/WalletWidget";
import SocialFeed from "@/components/SocialFeed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Star, Zap, ChevronLeft } from "lucide-react";
import heroImage from "@assets/generated_images/Persian_geometric_hero_background_2c918c69.png";

export default function Home() {
  // TODO: Remove mock data
  const featuredCategories = [
    { id: "finance", name: "مالی", nameEn: "Finance", icon: "💰", count: 24, trending: true },
    { id: "social", name: "اجتماعی", nameEn: "Social", icon: "👥", count: 18 },
    { id: "games", name: "بازی", nameEn: "Games", icon: "🎮", count: 32, trending: true },
    { id: "tools", name: "ابزار", nameEn: "Tools", icon: "🔧", count: 15 },
  ];

  const featuredApps = [
    {
      id: "crypto-exchange",
      name: "صرافی کریپتو",
      nameEn: "Crypto Exchange",
      description: "خرید و فروش ارز دیجیتال با بهترین نرخ‌ها و امنیت بالا. پشتیبانی از بیش از ۱۰۰ ارز دیجیتال مختلف.",
      category: "مالی",
      rating: 4.8,
      downloads: "10K+",
      icon: "/api/placeholder/64/64",
    },
    {
      id: "social-network",
      name: "شبکه اجتماعی فارسی",
      nameEn: "Persian Social Network",
      description: "پلتفرم اجتماعی اختصاصی برای کاربران فارسی‌زبان با امکانات پیشرفته و حریم خصوصی بالا.",
      category: "اجتماعی",
      rating: 4.6,
      downloads: "25K+",
      icon: "/api/placeholder/64/64",
    },
  ];

  const socialPosts = [
    {
      id: "1",
      user: {
        name: "علی احمدی",
        username: "ali_ahmadi",
        avatar: "/api/placeholder/40/40",
        verified: true
      },
      content: "اپ جدید صرافی کریپتو رو امتحان کردم. واقعاً عالیه! رابط کاربری بسیار ساده و امن.",
      app: {
        name: "صرافی کریپتو",
        icon: "💰"
      },
      timestamp: "۲ ساعت",
      likes: 24,
      comments: 5,
      shares: 3,
      isLiked: false,
      trending: true
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <AppHeader />
      
      <main className="space-y-6">
        {/* Hero Section */}
        <div 
          className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="relative h-full flex items-center justify-center text-center p-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-vazir font-bold text-white">
                خوش آمدید به مرکز مینی اپ فارسی
              </h2>
              <p className="text-white/80 font-vazir">
                اکوسیستم کامل اپ، صرافی و شبکه اجتماعی
              </p>
              <div className="flex gap-2 justify-center pt-2">
                <Badge className="bg-chart-2 text-white">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  ۵۰+ اپ جدید
                </Badge>
                <Badge className="bg-primary text-white">
                  <Star className="w-3 h-3 mr-1" />
                  رتبه ۱ در ایران
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="font-vazir flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                دسترسی سریع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="h-16 flex flex-col gap-1 font-vazir"
                  onClick={() => console.log('Browse apps')}
                  data-testid="button-browse-apps"
                >
                  <span className="text-lg">📱</span>
                  مرور اپ‌ها
                </Button>
                <Button 
                  variant="outline" 
                  className="h-16 flex flex-col gap-1 font-vazir"
                  onClick={() => console.log('Trade crypto')}
                  data-testid="button-trade-crypto"
                >
                  <span className="text-lg">💱</span>
                  معامله کریپتو
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <CategorySection
            title="دسته‌بندی‌های محبوب"
            subtitle="اپ‌های برتر در هر دسته"
            categories={featuredCategories}
          />

          {/* Wallet Widget */}
          <WalletWidget />

          {/* Featured Apps */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-vazir font-bold">اپ‌های ویژه</h2>
              <Button variant="ghost" size="sm" className="text-primary font-vazir">
                همه
                <ChevronLeft className="w-4 h-4 mr-1" />
              </Button>
            </div>
            <div className="space-y-4">
              {featuredApps.map((app) => (
                <AppCard key={app.id} {...app} />
              ))}
            </div>
          </div>

          {/* Social Feed */}
          <div className="space-y-4">
            <h2 className="text-lg font-vazir font-bold">فعالیت‌های اجتماعی</h2>
            <SocialFeed posts={socialPosts} />
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}