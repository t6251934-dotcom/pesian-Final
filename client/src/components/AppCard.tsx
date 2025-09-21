import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Download, Heart } from "lucide-react";
import { useState } from "react";

interface AppCardProps {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  category: string;
  rating: number;
  downloads: string;
  icon: string;
  isInstalled?: boolean;
  isFavorite?: boolean;
}

export default function AppCard({
  id,
  name,
  nameEn,
  description,
  category,
  rating,
  downloads,
  icon,
  isInstalled = false,
  isFavorite = false
}: AppCardProps) {
  const [installed, setInstalled] = useState(isInstalled);
  const [favorite, setFavorite] = useState(isFavorite);

  const handleInstall = () => {
    setInstalled(true);
    console.log(`Installing app: ${name}`);
  };

  const handleFavorite = () => {
    setFavorite(!favorite);
    console.log(`${favorite ? 'Removed from' : 'Added to'} favorites: ${name}`);
  };

  return (
    <Card className="hover-elevate transition-all duration-200 w-full" data-testid={`card-app-${id}`}>
      <CardHeader className="flex flex-row items-center gap-3 pb-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src={icon} alt={name} />
          <AvatarFallback className="bg-primary text-primary-foreground font-vazir">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-vazir font-semibold text-sm truncate" data-testid={`text-app-name-${id}`}>
            {name}
          </h3>
          <p className="text-xs text-muted-foreground truncate">{nameEn}</p>
          <Badge variant="secondary" className="text-xs mt-1">{category}</Badge>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className={`w-8 h-8 ${favorite ? 'text-chart-2' : 'text-muted-foreground'}`}
          onClick={handleFavorite}
          data-testid={`button-favorite-${id}`}
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
        </Button>
      </CardHeader>
      
      <CardContent className="pt-0 pb-3">
        <p className="text-sm text-muted-foreground text-right leading-relaxed" data-testid={`text-app-description-${id}`}>
          {description}
        </p>
        
        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-current text-yellow-500" />
            <span data-testid={`text-rating-${id}`}>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="w-3 h-3" />
            <span data-testid={`text-downloads-${id}`}>{downloads}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button
          className="w-full font-vazir"
          variant={installed ? "secondary" : "default"}
          onClick={handleInstall}
          disabled={installed}
          data-testid={`button-install-${id}`}
        >
          {installed ? "نصب شده" : "نصب"}
        </Button>
      </CardFooter>
    </Card>
  );
}