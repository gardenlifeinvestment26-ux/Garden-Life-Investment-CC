import { useLocation } from "react-router-dom";
import LuxuryNavbar from "./LuxuryNavbar";
import Footer from "./Footer";
import VirtualAssistant from "./VirtualAssistant";
import { useEffect, ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  // Map routes to theme classes
  const themeMap: Record<string, string> = {
    "/": "bg-theme-home",
    "/creative": "bg-theme-creative",
    "/it-solutions": "bg-theme-it",
    "/music-education": "bg-theme-music",
    "/recording": "bg-theme-recording",
    "/store": "bg-theme-store",
    "/contact": "bg-theme-contact",
  };

  const currentTheme = themeMap[location.pathname] || "bg-theme-home";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${currentTheme}`}>
      <LuxuryNavbar />
      <main>
        {children}
      </main>
      <VirtualAssistant />
      <Footer />
    </div>
  );
};

export default Layout;
