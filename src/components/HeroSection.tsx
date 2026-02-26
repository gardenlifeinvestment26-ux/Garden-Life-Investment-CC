import { motion } from "motion/react";
import CTAButton from "./CTAButton";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  paragraph?: string;
  primaryCTA?: { text: string; to: string };
  secondaryCTA?: { text: string; to: string };
  showScrollIndicator?: boolean;
}

const HeroSection = ({ 
  title, 
  subtitle, 
  paragraph, 
  primaryCTA, 
  secondaryCTA,
  showScrollIndicator = false 
}: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Floating Gold Accents */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-20 w-96 h-96 bg-gold/10 blur-[120px] rounded-full" 
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 -left-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" 
      />

      <div className="max-w-5xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {subtitle && (
            <span className="inline-block px-4 py-1.5 mb-8 text-[10px] font-bold tracking-[0.4em] uppercase border border-gold/30 rounded-full text-gold glass">
              {subtitle}
            </span>
          )}
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-10 leading-[1.1] tracking-tight">
            {title.split('.').map((part, i, arr) => (
              <span key={i}>
                {part}{i < arr.length - 1 && <span className="text-gold">.</span>}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>

          {paragraph && (
            <div className="max-w-2xl mx-auto mb-14">
              {paragraph.split('\n\n').map((p, i) => (
                <p key={i} className="text-lg md:text-xl text-white/60 leading-relaxed font-light mb-4">
                  {p}
                </p>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {primaryCTA && (
              <CTAButton to={primaryCTA.to} variant="primary">
                {primaryCTA.text}
              </CTAButton>
            )}
            {secondaryCTA && (
              <CTAButton to={secondaryCTA.to} variant="secondary">
                {secondaryCTA.text}
              </CTAButton>
            )}
          </div>
        </motion.div>
      </div>

      {showScrollIndicator && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">Scroll</span>
          <div className="w-[1px] h-12 bg-linear-to-b from-gold to-transparent" />
        </motion.div>
      )}
    </section>
  );
};

export default HeroSection;
