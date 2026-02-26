import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: LucideIcon | any;
  delay?: number;
  accentColor?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon, delay = 0, accentColor = "gold" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ y: -10 }}
      className="glass p-10 rounded-2xl flex flex-col items-start text-left group transition-all duration-500 hover:border-white/20 relative overflow-hidden"
    >
      {/* Glow Accent */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 bg-${accentColor}`} />
      
      {Icon && (
        <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/5`}>
          <Icon className={`w-6 h-6 text-${accentColor}`} />
        </div>
      )}
      
      <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors duration-300">{title}</h3>
      <p className="text-white/50 leading-relaxed text-sm font-light">{description}</p>
      
      <div className={`mt-8 w-10 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-gold transition-all duration-700`} />
    </motion.div>
  );
};

export default ServiceCard;
