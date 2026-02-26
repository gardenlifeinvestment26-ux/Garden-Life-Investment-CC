import HeroSection from "../components/HeroSection";
import ServiceCard from "../components/ServiceCard";
import { 
  Activity, 
  RefreshCw, 
  ShieldCheck, 
  UserCheck 
} from "lucide-react";

const ITSolutions = () => {
  const services = [
    {
      title: "Comprehensive System Diagnostics",
      description: "Deep-level optimization and performance analysis to ensure your systems operate at peak efficiency.",
      icon: Activity
    },
    {
      title: "Software Deployment",
      description: "Enterprise-grade software updates and deployment strategies for seamless organizational workflow.",
      icon: RefreshCw
    },
    {
      title: "Secure Installation",
      description: "Performance enhancement and secure setup of critical digital infrastructure with a focus on confidentiality.",
      icon: ShieldCheck
    },
    {
      title: "Professional Technical Consultation",
      description: "Expert guidance on digital transformation and technical strategy for professionals and organizations.",
      icon: UserCheck
    }
  ];

  return (
    <div className="pb-20">
      <HeroSection 
        title="Advanced IT. Digital Solutions."
        subtitle="Confidential & Performance-Driven"
        paragraph="Confidential, efficient, and performance-driven technical services for professionals and organizations. We secure and optimize your digital landscape."
        primaryCTA={{ text: "Get Technical Audit", to: "/contact" }}
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <ServiceCard 
              key={i}
              title={service.title}
              description={service.description}
              icon={service.icon}
              delay={i * 0.1}
              accentColor="electric-blue"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ITSolutions;
