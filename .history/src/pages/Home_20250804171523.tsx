
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";

const Home = () => {
  const navigate = useNavigate();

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

  // Featured products preview - Replace with real products
  const featuredProducts = [
    {
      id: 1,
      name: "T-Shirt STR3ET Classic",
      price: "6 500 FCFA",
      image: "/lovable-uploads/4051b895-b09f-4980-b43b-aaf931b8d922.png"
    },
    {
      id: 2,
      name: "T-Shirt DAK'ART Urban", 
      price: "6 500 FCFA",
      image: "/lovable-uploads/5985373c-45f0-4654-b4f2-0ecf9c05fb8c.png"
    },
    {
      id: 3,
      name: "T-Shirt STR3ET Gold",
      price: "6 500 FCFA", 
      image: "/lovable-uploads/491ed946-62d1-4eb8-aa98-84fa23703460.png"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 md:pt-0"
        style={{
          backgroundImage: `url('/lovable-uploads/a85eadaa-8344-4fe9-a603-efe446eed80a.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 
            className="font-title text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold mb-6 md:mb-8 glitch-text neon-glow leading-tight"
            data-text="STR3ET DAK'ART"
          >
            STR3ET DAK'ART
          </h1>
          
          <p className="font-heading text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mb-3 md:mb-4 text-gold uppercase tracking-widest">
            Le streetwear made in Dakar
          </p>
          
          <p className="font-body text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed px-2">
            Découvrez l'authenticité urbaine dakaroise. Des vêtements uniques qui racontent l'histoire de nos rues, 
            conçus avec passion pour une génération qui ose.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <Button 
              onClick={() => navigate('/shop')}
              className="btn-hero px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Explorer la collection
            </Button>
            <Button 
              onClick={() => window.open("https://wa.me/c/221704933820", "_blank")}
              className="btn-whatsapp px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl street-glow"
            >
              Catalogue
            </Button>
          </div>
        </div>
        
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold rounded-full animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-red-accent rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-gold rounded-full animate-pulse delay-500"></div>
        </div>
      </section>

      {/* Featured Collection Preview */}
      <section className="py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-title text-3xl sm:text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-gold">
              COLLECTION PHARE
            </h2>
            <p className="font-body text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Découvrez nos pièces streetwear les plus populaires, 
              conçues pour exprimer votre style urbain dakarois.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {featuredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="street-card border-gold/20 overflow-hidden group cursor-pointer hover:border-gold/40 transition-all duration-300 mx-4 sm:mx-0"
                onClick={() => navigate('/shop')}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-56 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matt-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-red-accent text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-heading font-bold">
                    PROMO
                  </div>
                </div>
                
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-heading text-lg sm:text-xl font-semibold mb-2 text-foreground group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                  <span className="font-heading text-xl sm:text-2xl font-bold text-gold street-glow">
                    {product.price}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center px-4">
            <Button 
              onClick={() => navigate('/shop')}
              className="btn-hero px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-full"
            >
              Voir toute la collection
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 px-4 street-card">
        <div className="container mx-auto text-center">
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-12 text-gold px-4">
            STR3ET DAK'ART DIFFERENCE
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
            <div className="group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-gold to-gold-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-matt-black font-heading font-bold text-xl">100%</span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-semibold mb-4 text-foreground">
                Made in Dakar
              </h3>
              <p className="font-body text-sm sm:text-base text-muted-foreground">
                Vêtements conçus et produits localement avec fierté sénégalaise
              </p>
            </div>

            <div className="group">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-gold to-gold-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-matt-black font-heading font-bold text-xl">24H</span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-semibold mb-4 text-foreground">
                Livraison Express
              </h3>
              <p className="font-body text-sm sm:text-base text-muted-foreground">
                Livraison rapide à Dakar pour recevoir vos vêtements sans attendre
              </p>
            </div>

            <div className="group sm:col-span-2 md:col-span-1">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-gold to-gold-glow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-matt-black font-heading font-bold text-xl">★</span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-semibold mb-4 text-foreground">
                Qualité Premium
              </h3>
              <p className="font-body text-sm sm:text-base text-muted-foreground">
                Matériaux sélectionnés pour des vêtements durables et confortables
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
