import { useEffect } from "react";
import { Shield, MapPin, Truck, Heart, Star, Users, Zap, Crown, Diamond } from "lucide-react";
import { FaInstagram, FaSnapchat, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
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

  const features = [
    {
      icon: Crown,
      title: "QUALITÉ STREET",
      description: "Matériaux premium, coupes urbaines. Chaque pièce est pensée pour résister à l'énergie des rues de Dakar."
    },
    {
      icon: MapPin,
      title: "100% DAKAR",
      description: "Créé dans les quartiers, pour les quartiers. Notre identité dakaroise se ressent dans chaque détail."
    },
    {
      icon: Zap,
      title: "LIVRAISON FLASH",
      description: "Express dans tout Dakar. Parce que quand on veut du fresh, on n'attend pas."
    },
    {
      icon: Heart,
      title: "PASSION URBAINE",
      description: "Born in the streets, made with passion. Notre équipe vit et respire le streetwear sénégalais 24/7."
    },
    {
      icon: Diamond,
      title: "DESIGNS UNIQUES",
      description: "Pièces limitées, style unlimited. Nos créations fusionnent influences globales et codes dakarois."
    },
    {
      icon: Users,
      title: "STREET FAMILY",
      description: "Plus qu'une marque, une famille. STR3ET DAK'ART unit la jeunesse urbaine du Sénégal."
    }
  ];

  const timeline = [
    {
      year: "2022",
      title: "NAISSANCE STREET",
      description: "Born in the hood. STR3ET DAK'ART émerge des rues de Dakar avec une mission : créer le streetwear sénégalais le plus authentique."
    },
    {
      year: "2023", 
      title: "FIRST DROP",
      description: "Notre première collection explose dans les quartiers. T-shirts et hoodies qui définissent le nouveau style street dakarois."
    },
    {
      year: "2024",
      title: "STREET EMPIRE",
      description: "Expansion totale : vestes, pantalons, accessoires. STR3ET DAK'ART devient LA référence streetwear au Sénégal."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 street-gradient opacity-20"></div>
          <div 
            className="absolute inset-0 opacity-5 bg-center bg-no-repeat bg-contain"
            style={{
              backgroundImage: `url('/lovable-uploads/a85eadaa-8344-4fe9-a603-efe446eed80a.png')`
            }}
          ></div>
          
          <div className="container mx-auto relative z-10">
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-block mb-4 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full">
                <span className="font-heading text-sm md:text-base font-semibold text-gold tracking-wider">
                  OUR STORY
                </span>
              </div>
              <h1 className="font-title text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gold leading-tight">
                FROM THE STREETS
                <br className="hidden md:block" />
                <span className="text-foreground">TO THE WORLD</span>
              </h1>
              <p className="font-body text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Né dans les rues de Dakar, forgé par la passion du streetwear. 
                <span className="text-gold font-semibold"> STR3ET DAK'ART </span>
                c'est l'expression authentique de la culture urbaine sénégalaise qui inspire le monde.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 md:py-20 px-4 street-card">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -inset-4 street-gradient opacity-20 rounded-2xl blur-xl"></div>
                  <blockquote className="relative font-body text-xl md:text-2xl font-medium text-foreground mb-6 leading-relaxed">
                    "REAL RECOGNIZES REAL. 
                    <span className="text-gold"> STR3ET DAK'ART </span>
                    c'est pour cette génération qui n'a pas peur d'affirmer son identité. 
                    On porte nos racines avec fierté, on crée avec passion."
                  </blockquote>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-px bg-gold"></div>
                    <span className="font-heading text-sm font-semibold text-gold tracking-wider">FOUNDERS</span>
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="flex justify-center lg:justify-end">
                  <div className="grid grid-cols-2 gap-4 max-w-sm">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="aspect-square bg-gradient-to-br from-gold/20 to-transparent rounded-xl border border-gold/30 backdrop-blur-sm"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 md:py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gold">
                WHY WE'RE DIFFERENT
              </h2>
              <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
                Ce qui nous rend unique dans le game du streetwear sénégalais
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <Card 
                  key={index}
                  className="street-card border-gold/20 hover:border-gold/50 transition-all duration-300 group hover:scale-105"
                >
                  <CardContent className="p-6 md:p-8 text-center">
                    <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 md:mb-6 street-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 street-glow">
                      <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-matt-black" />
                    </div>
                    <h3 className="font-heading text-lg md:text-xl font-bold mb-3 md:mb-4 text-gold">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-20 px-4 street-card">
          <div className="container mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gold">
                OUR JOURNEY
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                L'évolution d'un rêve street en réalité dakaroise
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center mb-8 md:mb-12 last:mb-0 group">
                  <div className="flex-shrink-0 mb-4 sm:mb-0">
                    <div className="w-14 h-14 md:w-16 md:h-16 street-gradient rounded-xl flex items-center justify-center mr-0 sm:mr-6 md:mr-8 group-hover:scale-110 transition-transform duration-300 street-glow">
                      <span className="font-heading font-bold text-xs md:text-sm text-matt-black">{item.year}</span>
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-heading text-xl md:text-2xl font-bold mb-2 md:mb-3 text-gold">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values & Social */}
        <section className="py-16 md:py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gold">
                OUR DNA
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Les valeurs qui définissent notre identité street
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto mb-16">
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 street-gradient rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 street-glow">
                  <Shield className="w-10 h-10 text-matt-black" />
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-bold mb-4 text-gold">
                  AUTHENTICITÉ
                </h3>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  100% Dakar, 100% real. Nos racines sont notre force, notre identité est notre signature.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 street-gradient rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 street-glow">
                  <Diamond className="w-10 h-10 text-matt-black" />
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-bold mb-4 text-gold">
                  EXCELLENCE
                </h3>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  Premium quality, street attitude. Chaque pièce est pensée pour durer dans les rues et dans le temps.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 street-gradient rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 street-glow">
                  <Users className="w-10 h-10 text-matt-black" />
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-bold mb-4 text-gold">
                  FAMILY
                </h3>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  Une communauté, une famille. Ensemble on représente le streetwear sénégalais dans le monde.
                </p>
              </div>
            </div>

            {/* Social Media Section */}
            <div className="text-center">
              <div className="inline-block mb-8 px-6 py-3 street-card border border-gold/30 rounded-full">
                <span className="font-heading text-sm font-semibold text-gold tracking-wider">
                  FOLLOW THE MOVEMENT
                </span>
              </div>
              
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-6 text-foreground">
                Rejoins la <span className="text-gold">STR3ET FAMILY</span>
              </h3>
              
              <p className="font-body text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Suis-nous sur les réseaux pour du contenu exclusif, les dernières drops et l'actualité street de Dakar
              </p>
              
               <div className="flex justify-center items-center space-x-4 md:space-x-6 mb-8">
                <a 
                  href="https://www.instagram.com/str3et.dakar?igsh=NWo1c2JsMnNkajJz&utm_source=qr" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 md:w-14 md:h-14 street-card border border-gold/30 rounded-xl flex items-center justify-center hover:border-gold hover:scale-110 transition-all duration-300 street-glow group"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-6 h-6 md:w-7 md:h-7 text-gold group-hover:text-gold-glow" />
                </a>
                <a 
                  href="https://t.snapchat.com/MCjNlSqW" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 md:w-14 md:h-14 street-card border border-gold/30 rounded-xl flex items-center justify-center hover:border-gold hover:scale-110 transition-all duration-300 street-glow group"
                  aria-label="Snapchat"
                >
                  <FaSnapchat className="w-6 h-6 md:w-7 md:h-7 text-gold group-hover:text-gold-glow" />
                </a>
                <a 
                  href="https://www.tiktok.com/@str33t.dkr?_t=ZN-8yVFGouhSDO&_r=1" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 md:w-14 md:h-14 street-card border border-gold/30 rounded-xl flex items-center justify-center hover:border-gold hover:scale-110 transition-all duration-300 street-glow group"
                  aria-label="TikTok"
                >
                  <FaTiktok className="w-6 h-6 md:w-7 md:h-7 text-gold group-hover:text-gold-glow" />
                </a>
              </div>
              
              <Button
                onClick={() => window.open("https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h", "_blank")}
                className="inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 street-gradient rounded-full font-heading font-bold text-matt-black hover:scale-105 transition-all duration-300 street-glow"
              >
                <FaWhatsapp className="w-5 h-5 md:w-6 md:h-6" />
                <span className="text-sm md:text-base">Catalogue WhatsApp</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;