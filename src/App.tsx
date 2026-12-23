import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
