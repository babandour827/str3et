import { useEffect } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaInstagram, FaTiktok, FaSnapchatGhost } from "react-icons/fa";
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
      url: "#",
      color: "hover:text-[#E1306C]",
      iconColor: "text-[#E1306C] group-hover:text-[#E1306C]",
      description: "Suivez nos dernières créations et coulisses"
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "#",
      color: "hover:text-[#FE2C55]",
      iconColor: "text-[#FE2C55] group-hover:text-[#FE2C55]",
      description: "Découvrez nos contenus créatifs et tendances"
    },
    {
      name: "Snapchat",
      icon: FaSnapchatGhost,
      url: "#",
      color: "hover:text-[#FFFC00]",
      iconColor: "text-[#FFFC00] group-hover:text-[#FFFC00]",
      description: "Suivez nos stories exclusives et nouveautés"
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
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6 text-gold">
              CONTACTEZ-NOUS
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Une question sur nos vêtements ? Besoin de conseils pour votre style ? 
              Notre équipe STR3ET DAK'ART est là pour vous accompagner dans votre choix.
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-20 px-4 bg-matt-black/30">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-16 text-center text-gold">
              COMMENT NOUS JOINDRE
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactMethods.map((method, index) => (
                <Card 
                  key={index}
                  className="bg-card border-border hover:border-gold/50 transition-all duration-300 group cursor-pointer"
                  onClick={() => method.action && window.open(method.action)}
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-gold to-gold-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <method.icon className="w-8 h-8 text-matt-black" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">
                      {method.title}
                    </h3>
                    <p className="font-body text-lg font-semibold text-gold mb-2">
                      {method.value}
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      {method.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-8 text-gold">
              COMMANDE EXPRESS
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              La façon la plus rapide de commander vos vêtements STR3ET DAK'ART
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
              <Button 
                onClick={() => window.open('https://wa.me/221704933820?text=Bonjour, je souhaite commander des vêtements STR3ET DAK\'ART', '_blank')}
                className="btn-whatsapp px-8 py-4 text-lg font-heading font-semibold rounded-full flex-1"
              >
                Commander par WhatsApp
              </Button>
              <Button 
                onClick={() => window.open('https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h', '_blank')}
                variant="outline"
                className="border-gold text-gold hover:bg-gold/10 px-8 py-4 text-lg font-heading font-semibold rounded-full flex-1"
              >
                Catalogue Complet
              </Button>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="py-20 px-4 bg-matt-black/30">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-8 text-center text-gold">
              SUIVEZ-NOUS
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-16 text-center max-w-2xl mx-auto">
              Restez connectés pour ne rien manquer de l'actualité STR3ET DAK'ART
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className={`group h-auto p-8 border-2 border-gold/30 bg-transparent hover:bg-gold/10 hover:border-gold transition-all duration-300 ${social.color}`}
                  onClick={() => window.open(social.url, '_blank')}
                >
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-2 border-current flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <social.icon className={`w-8 h-8 ${social.iconColor}`} />
                    </div>
                    <div className="text-center">
                      <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-current transition-colors">
                        {social.name}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground mt-2 group-hover:text-foreground transition-colors">
                        {social.description}
                      </p>
                    </div>
                  </div>
                </Button>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="flex flex-wrap justify-center gap-4">
                <span className="font-body text-muted-foreground px-4 py-2 bg-concrete/20 rounded-full">
                  #STR3ETDAKART
                </span>
                <span className="font-body text-muted-foreground px-4 py-2 bg-concrete/20 rounded-full">
                  #DAKARSTREETWARE
                </span>
                <span className="font-body text-muted-foreground px-4 py-2 bg-concrete/20 rounded-full">
                  #MADEINSENEGAL
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-16 text-center text-gold">
              QUESTIONS FRÉQUENTES
            </h2>
            
            <div className="max-w-4xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-8">
                    <h3 className="font-heading text-xl font-semibold mb-4 text-gold">
                      {faq.question}
                    </h3>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="font-body text-muted-foreground mb-6">
                Vous avez une autre question ?
              </p>
              <Button 
                onClick={() => window.open('https://wa.me/221704933820?text=Bonjour, j\'ai une question concernant STR3ET DAK\'ART', '_blank')}
                className="btn-whatsapp px-8 py-4 text-lg font-heading font-semibold rounded-full"
              >
                Contactez-nous directement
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