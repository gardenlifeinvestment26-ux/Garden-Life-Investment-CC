import HeroSection from "../components/HeroSection";
import ServiceCard from "../components/ServiceCard";
import { 
  Music, 
  Piano, 
  Mic, 
  Users, 
  Church 
} from "lucide-react";
import { motion } from "motion/react";

const MusicEducation = () => {
  const services = [
    {
      title: "Advanced Music Theory",
      description: "High-level composition and theory training for serious artists seeking a deeper understanding of music.",
      icon: Music
    },
    {
      title: "Piano & Guitar Instruction",
      description: "Professional instrumental training focused on technique, expression, and performance excellence.",
      icon: Piano
    },
    {
      title: "Executive Vocal Coaching",
      description: "Performance training and vocal development for soloists and professional speakers.",
      icon: Mic
    },
    {
      title: "Private Masterclasses",
      description: "Exclusive group sessions and private masterclasses for intensive artistic development.",
      icon: Users
    },
    {
      title: "Choir & Church Leadership",
      description: "Specialized workshops for choir directors and church music leaders to elevate group performance.",
      icon: Church
    }
  ];

  return (
    <div className="pb-20 relative overflow-hidden">
      {/* Animated Soundwave Background */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            animate={{ d: ["M0 500 Q250 400 500 500 T1000 500", "M0 500 Q250 600 500 500 T1000 500", "M0 500 Q250 400 500 500 T1000 500"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      </div>

      <HeroSection 
        title="Elite Music Education. Artistic Development."
        subtitle="High-Level Training Programs"
        paragraph="Structured, high-level training programs for serious artists and institutions seeking excellence. We nurture talent with academic rigor and creative passion."
        primaryCTA={{ text: "Apply for Enrollment", to: "/contact" }}
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard 
              key={i}
              title={service.title}
              description={service.description}
              icon={service.icon}
              delay={i * 0.1}
              accentColor="ivory"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default MusicEducation;
