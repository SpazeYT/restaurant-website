import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import FeaturedDishes from '@/components/FeaturedDishes';
import OpeningHours from '@/components/OpeningHours';
import TestimonialsSection from '@/components/TestimonialsSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] dark:bg-[#0f172a] dark:text-[#f8fafc]">
      <Navbar />
      <Hero
        tagline="Premium Dining Experience"
        title="Discover Culinary Excellence"
        subtitle="A refined restaurant journey where every dish tells a story of passion and craftsmanship. From signature creations to carefully curated wine pairings, we invite you to savor the art of fine dining."
        ctaText="View Menu"
        ctaLink="/menu"
      />
      <FeaturedDishes />
      <OpeningHours />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
