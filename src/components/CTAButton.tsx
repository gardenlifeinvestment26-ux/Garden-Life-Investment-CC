import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface CTAButtonProps {
  to: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const CTAButton = ({ to, variant = "primary", children, className = "", onClick }: CTAButtonProps) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all duration-500 flex items-center justify-center gap-2 group";
  
  const variants = {
    primary: "bg-gold text-black hover:bg-gold-light hover:scale-105 shadow-lg shadow-gold/20",
    secondary: "border border-gold text-gold hover:bg-gold hover:text-black",
  };

  if (to.startsWith("#")) {
    return (
      <a href={to} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {children}
        {variant === "primary" && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
      </a>
    );
  }

  return (
    <Link to={to} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
      {variant === "primary" && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </Link>
  );
};

export default CTAButton;
