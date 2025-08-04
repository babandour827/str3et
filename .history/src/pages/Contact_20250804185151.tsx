import { useEffect } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaInstagram, FaTiktok, FaSnapchat } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contact = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const contactMethods = [
    {
      icon: Phone,
      title: "Téléphone",
      value: "+221 70 493 38 20",
      action: "tel:+221704933820",
      description: "Appelez-nous directement pour toute question"
    },
    {
      icon: Mail,
      title: "Email",
      value: "str3etdakart@hotmail.com",
      action: "mailto:str3etdakart@hotmail.com",
      description: "Écrivez-nous pour des demandes détaillées"
    },
    {
      icon: MapPin,
      title: "Localisation",
      value: "Dakar, Sénégal",
      action: "",
      description: "Livraison dans toute la région de Dakar"
    },
    {
      icon: Clock,
      title: "Horaires",
      value: "Lun-Sam: 9h-19h",
      action: "",
      description: "Service client disponible 6j/7"
    }
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/str3et.dakar?igsh=NWo1c2JsMnNkajJz&utm_source=qr",
      bgColor: "bg-gradient-to-br from-purple-600 via-pink-600 to-amber-500",
      borderColor: "border-pink-600",
      shadow: "shadow-[0_0_15px_rgba(225,48,108,0.5)]",
      description: "Galerie street & coulisses",
      handle: "@str3et.dakar"
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "https://www.tiktok.com/@str33t.dkr?_t=ZN-8yVFGouhSDO&_r=1",
      bgColor: "bg-gradient-to-br from-gray-900 to-[#FE2C55]",
      borderColor: "border-[#25F4EE]",
      shadow: "shadow-[0_0_15px_rgba(37,244,238,0.3)]",
      description: "Vidéos hype & tendances",
      handle: "@str33t.dkr"
    },
    {
      name: "Snapchat",
      icon: FaSnapchat,
      url: "https://t.snapchat.com/MCjNlSqW",
      bgColor: "bg-[#FFFC00]",
      borderColor: "border-yellow-400",
      shadow: "shadow-[0_0_15px_rgba(255,252,0,0.5)]",
      description: "Stories éphémères",
      handle: "str3et.dkr"
    }
  ];

  const faqs = [
    {
      question: "Comment commander mes vêtements ?",
      answer: "Vous pouvez commander directement via WhatsApp en cliquant sur les boutons 'Commander' sur chaque produit, ou en consultant notre catalogue WhatsApp."
    },
    {
      question: "Quels sont les délais de livraison ?",
      answer: "Nous livrons en 24-48h à Dakar et banlieue. Pour les autres régions du Sénégal, comptez 3-5 jours ouvrables."
    },
    {
      question: "Puis-je échanger ou retourner un vêtement ?",
      answer: "Oui, vous avez 7 jours pour échanger un article non porté avec étiquettes. Contactez-nous via WhatsApp pour organiser l'échange."
    },
    {
      question: "Les tailles correspondent-elles aux standards européens ?",
      answer: "Nos tailles suivent les standards européens. Consultez notre guide des tailles ou contactez-nous pour des conseils personnalisés."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <div className="pt-24">
        {/* Hero Section - Style Graffiti */}
        <section className="py-20 px-4 bg-black bg-opacity-90">
          <div className="container mx-auto text-center">
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              CONTACTEZ LA STR3ET
            </h1>
            <p className="font-body text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed uppercase tracking-wider">
              UNE QUESTION SUR NOTRE COLLECTION ? BESOIN DE CONSEILS STREETWEAR ?
            </p>
          </div>
        </section>

        {/* Contact Methods - Style Urban */}
        <section className="py-20 px-4 bg-gray-800">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              COMMENT NOUS JOINDRE
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <div 
                  key={index}
                  className="bg-gray-900 border-2 border-gray-700 hover:border-yellow-500 transition-all duration-300 group cursor-pointer rounded-lg p-1"
                  onClick={() => method.action && window.open(method.action)}
                >
                  <div className="bg-gray-800 p-6 text-center h-full rounded-lg">
                    <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                      <method.icon className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white mb-2 uppercase tracking-wider">
                      {method.title}
                    </h3>
                    <p className="font-body text-base font-semibold text-yellow-400 mb-2">
                      {method.value}
                    </p>
                    <p className="font-body text-sm text-gray-400">
                      {method.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Section - Style Urgent */}
        <section className="py-20 px-4 bg-black">
          <div className="container mx-auto text-center">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-8 text-yellow-400">
              COMMANDE EXPRESS
            </h2>
            <p className="font-body text-lg text-gray-300 mb-12 max-w-2xl mx-auto uppercase tracking-wider">
              LA WAY LA PLUS FAST POUR COPPER TA STREETWEAR
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <Button 
                onClick={() => window.open('https://wa.me/221704933820?text=Yo STR3ET, je veux commander!', '_blank')}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-8 py-4 text-lg font-bold rounded-none border-2 border-white text-white"
              >
                🔥 COMMANDER NOW 🔥
              </Button>
              <Button 
                onClick={() => window.open('https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h', '_blank')}
                variant="outline"
                className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-8 py-4 text-lg font-bold rounded-none"
              >
                Voir le Full Catalog
              </Button>
            </div>
          </div>
        </section>

        {/* Social Media - Style Street */}
        <section className="py-20 px-4 bg-gray-900">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-6xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              FOLLOW LA STR3ET
            </h2>
            <p className="font-body text-lg text-gray-400 mb-16 text-center max-w-2xl mx-auto uppercase tracking-wider">
              RESTE CONNECTÉ POUR NE RIEN LOUPER
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {socialLinks.map((social, index) => (
                <div 
                  key={index}
                  className={`relative p-1 rounded-lg ${social.bgColor} ${social.shadow} transform transition-all hover:scale-105 duration-300 cursor-pointer`}
                  onClick={() => window.open(social.url, '_blank')}
                >
                  <div className="bg-black p-6 rounded-lg h-full flex flex-col items-center group">
                    <div className={`w-16 h-16 rounded-full ${social.bgColor} flex items-center justify-center mb-4 border-2 ${social.borderColor}`}>
                      <social.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-2 uppercase tracking-wider">
                      {social.name}
                    </h3>
                    <p className="font-body text-sm text-gray-400 mb-4 text-center">
                      {social.description}
                    </p>
                    <div className="mt-auto w-full">
                      <div className="px-4 py-2 bg-gray-900 text-xs text-white rounded border border-gray-700 text-center font-mono">
                        {social.handle}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="flex flex-wrap justify-center gap-3">
                {["#STR3ETGANG", "#DAKARSTREET", "#MADEINSENEGAL"].map((tag, i) => (
                  <span key={i} className="font-body text-yellow-400 px-4 py-2 bg-black rounded-full border border-yellow-400 text-sm uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ - Style Urban */}
        <section className="py-20 px-4 bg-gray-800">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              FAQ STREET
            </h2>
            
            <div className="max-w-4xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-900 border-l-4 border-yellow-500 p-6">
                  <h3 className="font-heading text-xl font-bold text-white mb-3 uppercase tracking-wider">
                    {faq.question}
                  </h3>
                  <p className="font-body text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="font-body text-gray-400 mb-6 uppercase tracking-wider">
                AUTRE QUESTION ? HIT US UP
              </p>
              <Button 
                onClick={() => window.open('https://wa.me/221704933820?text=Yo STR3ET, j\'ai une question...', '_blank')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 px-8 py-4 text-lg font-bold rounded-none border-2 border-white text-black"
              >
                CONTACT DIRECT
              </Button>
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;