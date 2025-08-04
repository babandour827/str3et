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
      description: "Appelez-nous directement"
    },
    {
      icon: Mail,
      title: "Email",
      value: "str3etdakart@hotmail.com",
      action: "mailto:str3etdakart@hotmail.com",
      description: "Écrivez-nous vos demandes"
    },
    {
      icon: MapPin,
      title: "Localisation",
      value: "Dakar, Sénégal",
      action: "",
      description: "Livraison dans toute Dakar"
    },
    {
      icon: Clock,
      title: "Horaires",
      value: "Lun-Sam: 9h-19h",
      action: "",
      description: "Service client 6j/7"
    }
  ];

  const socialLinks = [
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "https://www.instagram.com/str3et.dakar",
      color: "bg-gradient-to-br from-purple-600 to-pink-600",
      textColor: "text-white",
      handle: "@str3et.dakar"
    },
    {
      name: "TikTok",
      icon: FaTiktok,
      url: "https://www.tiktok.com/@str33t.dkr",
      color: "bg-gradient-to-br from-gray-900 to-red-600",
      textColor: "text-white",
      handle: "@str33t.dkr"
    },
    {
      name: "Snapchat",
      icon: FaSnapchat,
      url: "https://t.snapchat.com/MCjNlSqW",
      color: "bg-gradient-to-br from-yellow-400 to-yellow-200",
      textColor: "text-black",
      handle: "str3et.dkr"
    }
  ];

  const faqs = [
    {
      question: "Comment commander ?",
      answer: "Via WhatsApp en cliquant sur 'Commander' ou notre catalogue."
    },
    {
      question: "Délais de livraison ?",
      answer: "24-48h à Dakar, 3-5 jours pour le reste du Sénégal."
    },
    {
      question: "Échanges possibles ?",
      answer: "Oui, sous 7 jours pour articles non portés avec étiquettes."
    },
    {
      question: "Tailles européennes ?",
      answer: "Oui, consultez notre guide des tailles."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h1 className="font-bold text-4xl md:text-6xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              CONTACT STR3ET
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Des questions sur nos collections ? Besoin de conseils streetwear ?
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16 px-4 bg-gray-800">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-yellow-400">
              COMMENT NOUS CONTACTER
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <div 
                  key={index}
                  className="bg-gray-700 rounded-lg p-6 text-center hover:bg-gray-600 transition cursor-pointer"
                  onClick={() => method.action && window.open(method.action)}
                >
                  <div className="w-14 h-14 mx-auto mb-4 bg-yellow-500 rounded-full flex items-center justify-center">
                    <method.icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {method.title}
                  </h3>
                  <p className="text-yellow-400 font-medium mb-2">
                    {method.value}
                  </p>
                  <p className="text-sm text-gray-300">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-yellow-400">
              COMMANDE RAPIDE
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button 
                onClick={() => window.open('https://wa.me/221704933820', '_blank')}
                className="bg-green-500 hover:bg-green-600 px-6 py-3 font-bold"
              >
                Commander sur WhatsApp
              </Button>
              <Button 
                onClick={() => window.open('https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h', '_blank')}
                variant="outline"
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-6 py-3"
              >
                Voir le Catalogue
              </Button>
            </div>
          </div>
        </section>

        {/* Social Media - Compact */}
        <section className="py-16 px-4 bg-gray-800">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-yellow-400">
              REJOIGNEZ-NOUS
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {socialLinks.map((social, index) => (
                <div 
                  key={index}
                  className={`${social.color} p-1 rounded-lg hover:shadow-lg transition cursor-pointer`}
                  onClick={() => window.open(social.url, '_blank')}
                >
                  <div className="bg-gray-900 rounded-md p-4 text-center h-full">
                    <div className="w-12 h-12 mx-auto mb-3 bg-white rounded-full flex items-center justify-center">
                      <social.icon className={`w-5 h-5 ${social.textColor === 'text-black' ? 'text-black' : 'text-current'}`} />
                    </div>
                    <h3 className="font-semibold text-white mb-1">
                      {social.name}
                    </h3>
                    <p className="text-xs text-gray-300">
                      {social.handle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <div className="flex flex-wrap justify-center gap-2">
                {["#STR3ETDAKAR", "#STREETWEAR", "#DAKARFASHION"].map((tag, i) => (
                  <span key={i} className="text-yellow-400 px-3 py-1 bg-black/30 rounded-full text-sm border border-yellow-400/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-yellow-400">
              FAQ
            </h2>
            
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-400">
                  <h3 className="font-semibold text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button 
                onClick={() => window.open('https://wa.me/221704933820', '_blank')}
                className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 font-bold text-black"
              >
                Contact Rapide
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