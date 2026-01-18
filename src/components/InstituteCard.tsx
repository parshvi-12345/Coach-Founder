import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart, BadgeCheck } from 'lucide-react';
import { Institute, CATEGORY_LABELS } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface InstituteCardProps {
  institute: Institute;
  isFavorite?: boolean;
  onFavoriteChange?: () => void;
}

export function InstituteCard({ institute, isFavorite = false, onFavoriteChange }: InstituteCardProps) {
  const { user } = useAuth();
  const [favorite, setFavorite] = useState(isFavorite);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error('Please sign in to save favorites');
      return;
    }

    setLoading(true);
    try {
      if (favorite) {
        await (supabase as any)
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('institute_id', institute.id);
        setFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await (supabase as any)
          .from('favorites')
          .insert({ user_id: user.id, institute_id: institute.id });
        setFavorite(true);
        toast.success('Added to favorites');
      }
      onFavoriteChange?.();
    } catch {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link to={`/institute/${institute.id}`}>
      <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={institute.image_url || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop'}
            alt={institute.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {institute.is_verified && (
              <Badge className="gradient-verified text-white border-0 gap-1">
                <BadgeCheck className="h-3 w-3" />
                Verified
              </Badge>
            )}
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
              {CATEGORY_LABELS[institute.category]}
            </Badge>
          </div>

          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-3 right-3 h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background ${
              favorite ? 'text-primary' : 'text-muted-foreground'
            }`}
            onClick={toggleFavorite}
            disabled={loading}
          >
            <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {institute.name}
          </h3>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{institute.city}, {institute.state}</span>
            <span className="mx-1">•</span>
            <span>2.5 km</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-star text-star" />
              <span className="font-semibold text-foreground">
                {institute.avg_rating?.toFixed(1) || '4.5'}
              </span>
            </div>
            <span className="text-sm text-muted-foreground">
              ({institute.review_count || Math.floor(Math.random() * 2000) + 500} reviews)
            </span>
            {institute.price_range && (
              <span className="ml-auto font-semibold text-primary">
                {institute.price_range}
              </span>
            )}
          </div>

          {/* Features */}
          {institute.features && institute.features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {institute.features.slice(0, 3).map((feature, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs bg-muted/50 border-0"
                >
                  {feature}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
