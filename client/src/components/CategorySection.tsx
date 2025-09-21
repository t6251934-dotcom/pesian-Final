import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, TrendingUp } from "lucide-react";

interface Category {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  count: number;
  trending?: boolean;
}

interface CategorySectionProps {
  title: string;
  subtitle?: string;
  categories: Category[];
  showViewAll?: boolean;
}

export default function CategorySection({ 
  title, 
  subtitle, 
  categories, 
  showViewAll = true 
}: CategorySectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-vazir font-bold" data-testid="text-section-title">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-section-subtitle">
              {subtitle}
            </p>
          )}
        </div>
        {showViewAll && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-primary font-vazir"
            onClick={() => console.log(`View all ${title}`)}
            data-testid="button-view-all"
          >
            همه
            <ChevronLeft className="w-4 h-4 mr-1" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {categories.map((category) => (
          <Card 
            key={category.id} 
            className="hover-elevate cursor-pointer transition-all duration-200"
            onClick={() => console.log(`Category selected: ${category.name}`)}
            data-testid={`card-category-${category.id}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="text-2xl">{category.icon}</div>
                {category.trending && (
                  <Badge variant="secondary" className="text-xs">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    داغ
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <CardTitle className="text-sm font-vazir font-semibold mb-1" data-testid={`text-category-name-${category.id}`}>
                {category.name}
              </CardTitle>
              <p className="text-xs text-muted-foreground mb-2">{category.nameEn}</p>
              <Badge variant="outline" className="text-xs" data-testid={`badge-category-count-${category.id}`}>
                {category.count} اپ
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}