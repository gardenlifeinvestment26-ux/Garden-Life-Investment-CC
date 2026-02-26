import HeroSection from "../components/HeroSection";
import ServiceCard from "../components/ServiceCard";
import { Palette, Cpu, Music, Mic2 } from "lucide-react";
import { motion } from "motion/react";

const Home = () => {
  const previews = [
    {
      title: "Executive Creative",
      description: "Strategic visual identity solutions designed to position your brand with authority.",
      icon: Palette,
      path: "/creative",
      accent: "gold"
    },
    {
      title: "IT & Digital Solutions",
      description: "Confidential, efficient, and performance-driven technical services for professionals.",
      icon: Cpu,
      path: "/it-solutions",
      accent: "electric-blue"
    },
    {
      title: "Elite Music Education",
      description: "Structured, high-level training programs for serious artists and institutions.",
      icon: Music,
      path: "/music-education",
      accent: "ivory"
    },
    {
      title: "Signature Recording",
      description: "Industry-standard production services delivering clarity, depth, and global-quality sound.",
      icon: Mic2,
      path: "/recording",
      accent: "gold-metallic"
    }
  ];

  return (
    <div className="pb-20">
      <HeroSection 
        title="Our Executive Services"
        subtitle="Experience Excellence. Invest in Distinction."
        paragraph="At Garden Life Investment, we deliver refined, high-standard solutions tailored for discerning clients, institutions, and professionals who value excellence, precision, and distinction.\n\nWe combine creativity, technology, and expertise to produce results that elevate brands, talent, and businesses to their highest potential."
        primaryCTA={{ text: "Explore Services", to: "#services-preview" }}
        secondaryCTA={{ text: "Book Consultation", to: "/contact" }}
        showScrollIndicator={true}
      />

      <section id="services-preview" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Distinguished Solutions</h2>
            <div className="w-20 h-[1px] bg-gold mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {previews.map((service, i) => (
              <ServiceCard 
                key={i}
                title={service.title}
                description={service.description}
                icon={service.icon}
                delay={i * 0.1}
                accentColor={service.accent}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
