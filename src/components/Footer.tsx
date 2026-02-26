import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm">GLI</span>
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight text-white">
                Garden Life <span className="text-gold">Investment</span>
              </span>
            </Link>
            <p className="text-gold font-serif italic text-lg mb-4">"Value in Every Transaction"</p>
            <p className="text-white/40 max-w-md leading-relaxed">
              We serve clients who expect nothing less than exceptional quality and professional integrity in every engagement.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link to="/creative" className="hover:text-gold transition-colors">Creative & Branding</Link></li>
              <li><Link to="/it-solutions" className="hover:text-gold transition-colors">IT & Digital Solutions</Link></li>
              <li><Link to="/music-education" className="hover:text-gold transition-colors">Music Education</Link></li>
              <li><Link to="/recording" className="hover:text-gold transition-colors">Audio Production</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Connect</h4>
            <div className="flex gap-4 mb-8">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gold hover:text-black transition-all duration-500">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <Link to="/contact" className="text-sm font-bold text-gold uppercase tracking-widest hover:underline">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-white/30 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Garden Life Investment. All Rights Reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
