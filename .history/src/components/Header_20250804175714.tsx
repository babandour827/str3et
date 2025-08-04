
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-matt-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="/uploads/a85eadaa-8344-4fe9-a603-efe446eed80a.png" 
                alt="STR3ET DAK'ART Logo" 
                className="h-10 md:h-12 w-auto cursor-pointer"
                onClick={() => navigateToPage("/")}
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-6">
                <button 
                  onClick={() => navigateToPage("/")}
                  className={`font-heading font-medium transition-all duration-300 relative ${
                    location.pathname === "/" 
                      ? "text-gold after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-gold after:rounded-full" 
                      : "text-foreground hover:text-gold"
                  }`}
                >
                  Accueil
                </button>
                <button 
                  onClick={() => navigateToPage("/shop")}
                  className={`font-heading font-medium transition-all duration-300 relative ${
                    location.pathname === "/shop" 
                      ? "text-gold after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-gold after:rounded-full" 
                      : "text-foreground hover:text-gold"
                  }`}
                >
                  Shop
                </button>
                <button 
                  onClick={() => navigateToPage("/about")}
                  className={`font-heading font-medium transition-all duration-300 relative ${
                    location.pathname === "/about" 
                      ? "text-gold after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-gold after:rounded-full" 
                      : "text-foreground hover:text-gold"
                  }`}
                >
                  À propos
                </button>
                <button 
                  onClick={() => navigateToPage("/contact")}
                  className={`font-heading font-medium transition-all duration-300 relative ${
                    location.pathname === "/contact" 
                      ? "text-gold after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-gold after:rounded-full" 
                      : "text-foreground hover:text-gold"
                  }`}
                >
                  Contact
                </button>
              </div>
              
              <div className="h-6 w-px bg-border/50"></div>
              
              <div className="flex items-center space-x-3">
                <Button
                  onClick={() => window.open("https://wa.me/c/221704933820", "_blank")}
                  className="btn-whatsapp px-4 py-2 rounded-full font-heading font-medium transition-all duration-300 hover:scale-105 street-glow text-sm flex items-center gap-2"
                >
                  <MessageCircle size={16} />
                  Catalogue
                </Button>
                <Button
                  onClick={() => window.open("https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h", "_blank")}
                  variant="outline"
                  size="sm"
                  className="border-gold/40 text-gold hover:bg-gold/10 hover:border-gold px-3 py-2 rounded-full font-heading font-medium transition-all duration-300 hover:scale-105 text-xs flex items-center gap-2"
                >
                  <Megaphone size={14} />
                  Channel
                </Button>
              </div>
            </nav>

            {/* Theme Toggle & Mobile Menu */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground hover:text-gold p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-matt-black/80 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Mobile Menu */}
          <div className="absolute top-16 left-4 right-4 bg-card/95 backdrop-blur-md rounded-lg border border-gold/20 shadow-xl">
            <nav className="p-6">
              <div className="flex flex-col space-y-6">
                <button 
                  onClick={() => navigateToPage("/")}
                  className={`font-heading font-semibold text-lg transition-colors text-left flex items-center space-x-3 p-3 rounded-lg hover:bg-gold/10 ${
                    location.pathname === "/" ? "text-gold bg-gold/10" : "text-foreground hover:text-gold"
                  }`}
                >
                  <span className="w-2 h-2 bg-current rounded-full"></span>
                  <span>Accueil</span>
                </button>
                
                <button 
                  onClick={() => navigateToPage("/shop")}
                  className={`font-heading font-semibold text-lg transition-colors text-left flex items-center space-x-3 p-3 rounded-lg hover:bg-gold/10 ${
                    location.pathname === "/shop" ? "text-gold bg-gold/10" : "text-foreground hover:text-gold"
                  }`}
                >
                  <span className="w-2 h-2 bg-current rounded-full"></span>
                  <span>Shop</span>
                </button>
                
                <button 
                  onClick={() => navigateToPage("/about")}
                  className={`font-heading font-semibold text-lg transition-colors text-left flex items-center space-x-3 p-3 rounded-lg hover:bg-gold/10 ${
                    location.pathname === "/about" ? "text-gold bg-gold/10" : "text-foreground hover:text-gold"
                  }`}
                >
                  <span className="w-2 h-2 bg-current rounded-full"></span>
                  <span>À propos</span>
                </button>
                
                <button 
                  onClick={() => navigateToPage("/contact")}
                  className={`font-heading font-semibold text-lg transition-colors text-left flex items-center space-x-3 p-3 rounded-lg hover:bg-gold/10 ${
                    location.pathname === "/contact" ? "text-gold bg-gold/10" : "text-foreground hover:text-gold"
                  }`}
                >
                  <span className="w-2 h-2 bg-current rounded-full"></span>
                  <span>Contact</span>
                </button>
                
                {/* Mobile WhatsApp Buttons */}
                <div className="pt-4 border-t border-gold/20 space-y-3">
                  <Button
                    onClick={() => window.open("https://wa.me/c/221704933820", "_blank")}
                    className="btn-whatsapp w-full px-4 py-3 rounded-lg font-heading font-semibold text-lg street-glow"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <MessageCircle size={20} />
                      <span>Catalogue WhatsApp</span>
                    </span>
                  </Button>
                  <Button
                    onClick={() => window.open("https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h", "_blank")}
                    variant="outline"
                    className="border-gold text-gold hover:bg-gold/10 w-full px-4 py-3 rounded-lg font-heading font-semibold text-lg"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <Megaphone size={20} />
                      <span>Channel WhatsApp</span>
                    </span>
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
