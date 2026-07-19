import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Bike, Star, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-500 mix-blend-multiply" />
        </div>
        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1.5 rounded-full text-sm font-semibold text-orange-400">
              <Sparkles className="h-4 w-4" />
              <span>Smarter, Faster, Fresh Deliveries</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none">
              Your Favorite Meals, <span className="text-primary">Direct to Your Door.</span>
            </h1>
            <p className="text-lg text-slate-300">
              Order premium chef-crafted meals, quick-bite snacks, and custom desserts with fully automated high-speed routing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/restaurants" className="flex-1 sm:flex-none">
                <Button size="lg" className="w-full text-base font-bold bg-primary hover:bg-orange-600">
                  Find Restaurants Now
                </Button>
              </Link>
              <Link href="/signup" className="flex-1 sm:flex-none">
                <Button size="lg" variant="outline" className="w-full text-base font-bold border-white/30 text-white bg-white/5 hover:bg-white/10">
                  Join as Partner
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" 
              alt="Premium Gourmet Dishes"
              className="rounded-2xl shadow-2xl object-cover w-full max-w-lg aspect-square"
            />
          </div>
        </div>
      </section>

      {/* Feature Badges */}
      <section className="py-16 bg-white border-y">
        <div className="container grid md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-orange-100 text-primary rounded-xl">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Hyper-Local Sourcing</h3>
              <p className="text-sm text-muted-foreground">Browse regional exclusive culinary spots and premium local bistros.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-orange-100 text-primary rounded-xl">
              <Bike className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Express Smart Delivery</h3>
              <p className="text-sm text-muted-foreground">Real-time driver mapping algorithms dispatch shipments within seconds.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-orange-100 text-primary rounded-xl">
              <Star className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Verified Reviews</h3>
              <p className="text-sm text-muted-foreground">Every rating originates strictly from genuine, transactional customers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
