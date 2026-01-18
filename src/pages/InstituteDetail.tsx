import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Globe, Star, BadgeCheck, Heart } from 'lucide-react';
import { Header } from '@/components/Header';
import { ReviewCard } from '@/components/ReviewCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Institute, Review, CATEGORY_LABELS } from '@/types/database';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export default function InstituteDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [institute, setInstitute] = useState<Institute | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newRating, setNewRating] = useState(5);
  const [newReview, setNewReview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const fetchData = async () => {
    const { data: instituteData } = await (supabase as any)
      .from('institutes')
      .select('*')
      .eq('id', id)
      .single();
    
    if (instituteData) setInstitute(instituteData);

    const { data: reviewsData } = await (supabase as any)
      .from('reviews')
      .select('*, profile:profiles(*)')
      .eq('institute_id', id)
      .order('created_at', { ascending: false });
    
    if (reviewsData) setReviews(reviewsData);
    setLoading(false);
  };

  const handleSubmitReview = async () => {
    if (!user) {
      toast.error('Please sign in to write a review');
      return;
    }
    if (!newReview.trim()) {
      toast.error('Please write your review');
      return;
    }

    setSubmitting(true);
    const { error } = await (supabase as any)
      .from('reviews')
      .insert({
        institute_id: id,
        user_id: user.id,
        rating: newRating,
        content: newReview,
      });

    if (error) {
      if (error.message.includes('duplicate')) {
        toast.error('You have already reviewed this institute');
      } else {
        toast.error('Failed to submit review');
      }
    } else {
      toast.success('Review submitted!');
      setNewReview('');
      fetchData();
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  if (!institute) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold">Institute not found</h1>
          <Link to="/">
            <Button className="mt-4">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to search
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img
                src={institute.image_url || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1'}
                alt={institute.name}
                className="w-full h-full object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                {institute.is_verified && (
                  <Badge className="gradient-verified text-white border-0 gap-1">
                    <BadgeCheck className="h-3 w-3" />
                    Verified
                  </Badge>
                )}
                <Badge variant="secondary">{CATEGORY_LABELS[institute.category]}</Badge>
              </div>
              
              <h1 className="text-3xl font-bold">{institute.name}</h1>
              
              <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {institute.city}, {institute.state}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-star text-star" />
                  <span className="font-semibold text-foreground">4.7</span>
                  <span>({reviews.length} reviews)</span>
                </div>
              </div>

              <p className="mt-4 text-muted-foreground leading-relaxed">{institute.description}</p>

              {institute.features && institute.features.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {institute.features.map((feature, i) => (
                    <Badge key={i} variant="outline" className="bg-accent/50">{feature}</Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Reviews */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Honest Reviews</h2>
              
              {user && (
                <div className="p-4 bg-card rounded-xl border border-border space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">Your Rating:</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} onClick={() => setNewRating(star)}>
                          <Star className={`h-5 w-5 ${star <= newRating ? 'fill-star text-star' : 'text-muted-foreground/30'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <Textarea
                    placeholder="Share your honest experience..."
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                  />
                  <Button onClick={handleSubmitReview} disabled={submitting} className="gradient-primary">
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </div>
              )}

              {reviews.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="p-6 bg-card rounded-xl border border-border shadow-card sticky top-24">
              <div className="text-2xl font-bold text-primary mb-4">{institute.price_range}</div>
              
              <Button className="w-full gradient-primary shadow-button mb-4">Enquire Now</Button>
              <Button variant="outline" className="w-full">Schedule Visit</Button>

              <div className="mt-6 space-y-3 text-sm">
                {institute.phone && (
                  <a href={`tel:${institute.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                    <Phone className="h-4 w-4" /> {institute.phone}
                  </a>
                )}
                {institute.email && (
                  <a href={`mailto:${institute.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                    <Mail className="h-4 w-4" /> {institute.email}
                  </a>
                )}
                {institute.website && (
                  <a href={institute.website} target="_blank" rel="noopener" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                    <Globe className="h-4 w-4" /> Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
