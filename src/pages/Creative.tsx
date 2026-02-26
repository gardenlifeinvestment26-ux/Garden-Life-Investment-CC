import HeroSection from "../components/HeroSection";
import ServiceCard from "../components/ServiceCard";
import { 
  Layers, 
  Fingerprint, 
  Megaphone, 
  CreditCard, 
  FileCheck, 
  Camera 
} from "lucide-react";

const Creative = () => {
  const services = [
    {
      title: "Bespoke Graphic Design Solutions",
      description: "Custom visual assets that communicate your brand's unique narrative with precision and elegance.",
      icon: Layers
    },
    {
      title: "Premium Logo & Brand Identity",
      description: "Developing iconic symbols and comprehensive identity systems that command authority.",
      icon: Fingerprint
    },
    {
      title: "Corporate Marketing Collateral",
      description: "Flyers, posters, and campaign materials crafted for high-impact professional engagement.",
      icon: Megaphone
    },
    {
      title: "Executive Business Cards",
      description: "Branded stationery and business cards that leave a lasting impression of sophistication.",
      icon: CreditCard
    },
    {
      title: "Custom Corporate Documentation",
      description: "Design solutions for certificates, reports, and official documentation with a premium finish.",
      icon: FileCheck
    },
    {
      title: "Professional Studio Branding",
      description: "Studio photography and image branding services to elevate your personal or corporate presence.",
      icon: Camera
    }
  ];

  return (
    <div className="pb-20">
      <HeroSection 
        title="Executive Creative. Brand Development."
        subtitle="Strategic Visual Identity"
        paragraph="Strategic visual identity solutions designed to position your brand with authority and sophistication. We transform concepts into world-class visual experiences."
        primaryCTA={{ text: "Book Consultation", to: "/contact" }}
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
              accentColor="gold-light"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Creative;
