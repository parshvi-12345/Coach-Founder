import { Star, ThumbsUp, BadgeCheck } from 'lucide-react';
import { Review } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

interface ReviewCardProps {
  review: Review;
  onHelpful?: (reviewId: string) => void;
}

export function ReviewCard({ review, onHelpful }: ReviewCardProps) {
  const initials = review.profile?.full_name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U';

  return (
    <div className="p-4 bg-card rounded-xl border border-border animate-fade-in">
      <div className="flex items-start gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={review.profile?.avatar_url || undefined} />
          <AvatarFallback className="gradient-primary text-primary-foreground text-sm">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-foreground">
              {review.profile?.full_name || 'Anonymous User'}
            </span>
            {review.is_verified && (
              <span className="inline-flex items-center gap-1 text-xs text-success">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified Student
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= review.rating
                      ? 'fill-star text-star'
                      : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
            </span>
          </div>

          {review.title && (
            <h4 className="font-medium text-foreground mt-2">{review.title}</h4>
          )}
          
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            {review.content}
          </p>

          <div className="flex items-center gap-4 mt-3">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-muted-foreground hover:text-foreground gap-1.5"
              onClick={() => onHelpful?.(review.id)}
            >
              <ThumbsUp className="h-4 w-4" />
              Helpful ({review.helpful_count})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
