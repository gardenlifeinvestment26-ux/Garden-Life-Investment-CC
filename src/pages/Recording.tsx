import HeroSection from "../components/HeroSection";
import ServiceCard from "../components/ServiceCard";
import { 
  Disc, 
  Mic2, 
  Sliders, 
  Music2, 
  Headphones 
} from "lucide-react";

const Recording = () => {
  const services = [
    {
      title: "Album & Single Production",
      description: "Comprehensive production services from initial concept to final master, ensuring global-quality sound.",
      icon: Disc
    },
    {
      title: "Choir & Solo Sessions",
      description: "Professional recording sessions tailored for large groups or individual artists in a premium environment.",
      icon: Mic2
    },
    {
      title: "Mixing & Mastering",
      description: "Industry-standard audio engineering to deliver clarity, depth, and punch to your recordings.",
      icon: Sliders
    },
    {
      title: "Custom Music Arrangement",
      description: "Bespoke musical arrangements and production to bring your unique artistic vision to life.",
      icon: Music2
    },
    {
      title: "Session & Backup Services",
      description: "Professional session musicians and backup recording services to enhance your production.",
      icon: Headphones
    }
  ];

  return (
    <div className="pb-20">
      <HeroSection 
        title="Signature Recording. Audio Production."
        subtitle="Global Quality Sound"
        paragraph="Industry-standard production services delivering clarity, depth, and global-quality sound. Experience the pinnacle of audio engineering."
        primaryCTA={{ text: "Book Studio Time", to: "/contact" }}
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
              accentColor="gold-metallic"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Recording;
