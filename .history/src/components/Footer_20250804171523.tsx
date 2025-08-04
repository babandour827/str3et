import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaInstagram, FaSnapchat, FaTiktok } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  const navigateToPage = (path: string) => {
    navigate(path);
  };

  return (
    <footer id="contact" className="street-card border-t border-gold/20 py-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <img 
              src="/lovable-uploads/a85eadaa-8344-4fe9-a603-efe446eed80a.png" 
              alt="STR3ET DAK'ART Logo" 
              className="h-16 w-auto mb-6"
            />
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              STR3ET DAK'ART - L'authenticité urbaine dakaroise. 
              Nous créons des pièces streetwear qui racontent l'histoire de nos rues 
              avec passion et originalité.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/str3et.dakar?igsh=NWo1c2JsMnNkajJz&utm_source=qr" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center hover:bg-gold/20 transition-all duration-300 hover:scale-110 street-glow group"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5 text-gold group-hover:text-gold-glow" />
              </a>
              <a 
                href="https://t.snapchat.com/MCjNlSqW" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center hover:bg-gold/20 transition-all duration-300 hover:scale-110 street-glow group"
                aria-label="Snapchat"
              >
                <FaSnapchat className="w-5 h-5 text-gold group-hover:text-gold-glow" />
              </a>
              <a 
                href="https://www.tiktok.com/@str33t.dkr?_t=ZN-8yVFGouhSDO&_r=1" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center hover:bg-gold/20 transition-all duration-300 hover:scale-110 street-glow group"
                aria-label="TikTok"
              >
                <FaTiktok className="w-5 h-5 text-gold group-hover:text-gold-glow" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-heading text-xl font-semibold text-gold mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => navigateToPage("/")}
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToPage("/shop")}
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  Shop
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateToPage("/about")}
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <a 
                  href="https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  Catalogue WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-xl font-semibold text-gold mb-6">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold" />
                <a 
                  href="mailto:str3etdakart@hotmail.com"
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  str3etdakart@hotmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold" />
                <a 
                  href="tel:+221704933820"
                  className="font-body text-muted-foreground hover:text-gold transition-colors"
                >
                  +221 70 493 38 20
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gold" />
                <span className="font-body text-muted-foreground">
                  Dakar, Sénégal
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gold/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-muted-foreground text-center md:text-left">
              © 2024 STR3ET DAK'ART. Tous droits réservés. Made in Dakar with ❤️
            </p>
            <div className="flex space-x-6">
              <a 
                href="#" 
                className="font-body text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                Politique de confidentialité
              </a>
              <a 
                href="#" 
                className="font-body text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                Conditions d'utilisation
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;