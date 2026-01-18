import { useState, useEffect } from 'react';
import { ArrowRight, TrendingUp, Award } from 'lucide-react';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { HeroBanner } from '@/components/HeroBanner';
import { CategoryFilter } from '@/components/CategoryFilter';
import { InstituteCard } from '@/components/InstituteCard';
import { Institute, InstituteCategory } from '@/types/database';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState<InstituteCategory | 'all'>('all');
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInstitutes();
  }, [selectedCategory]);

  const fetchInstitutes = async () => {
    setLoading(true);
    let query = (supabase as any).from('institutes').select('*');
    
    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }
    
    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (!error && data) {
      setInstitutes(data as Institute[]);
    }
    setLoading(false);
  };

  const trendingInstitutes = institutes.slice(0, 3);
  const topRatedInstitutes = [...institutes].sort(() => Math.random() - 0.5).slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header onSearch={(q) => console.log('Search:', q)} />
      
      <main className="container mx-auto px-4 py-6 space-y-8">
        <HeroBanner />

        <CategoryFilter 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />

        {/* Trending Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Trending Near You
            </h2>
            <Link to="/explore">
              <Button variant="ghost" size="sm" className="gap-1 text-primary">
                See All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingInstitutes.map((institute) => (
                <InstituteCard key={institute.id} institute={institute} />
              ))}
            </div>
          )}
        </section>

        {/* Top Rated Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Top Rated
            </h2>
            <Link to="/explore">
              <Button variant="ghost" size="sm" className="gap-1 text-primary">
                See All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topRatedInstitutes.map((institute) => (
              <InstituteCard key={institute.id} institute={institute} />
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
