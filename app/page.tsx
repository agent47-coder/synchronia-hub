
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ProjectsGallery from '@/components/ProjectsGallery';
import Footer from '@/components/Footer';
import CodeRainCanvas from '@/components/CodeRainCanvas';
import AIChatbot from '@/components/AIChatbot';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0a0f0a]">
      <CodeRainCanvas />
      <Navbar />
      <Hero />
      <Services />
      <ProjectsGallery />
      <Footer />
      <AIChatbot />
    </div>
  );
}