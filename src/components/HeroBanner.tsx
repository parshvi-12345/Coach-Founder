import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl gradient-hero p-6 md:p-8 text-white">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-4">
          <Sparkles className="h-4 w-4" />
          AI Powered
        </div>
        
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Get Personalized Recommendations
        </h2>
        <p className="text-white/80 mb-6 max-w-md">
          Tell us your goals and we'll find the best institutes for you based on your location and preferences
        </p>
        
        <Link to="/recommendations">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 gap-2 shadow-button"
          >
            Start AI Chat
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
