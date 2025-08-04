import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
}

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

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

    const elements = document.querySelectorAll('.product-card');
    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [selectedCategory]);

  // STR3ET DAK'ART Collection - Images réelles des produits
  const products: Product[] = [
    {
      id: 1,
      name: "T-Shirt STR3ET Noir",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/a4e04a9f-663e-410d-9c3f-ace520cd0280.png",
      description: "T-shirt noir avec design ailes et épines au dos - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Noir"]
    },
    {
      id: 2,
      name: "T-Shirt STR3ET Blanc/Noir",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/1b382c3f-5a7f-4dd4-980f-e5668503cb4e.png",
      description: "Duo t-shirts blanc et noir avec logo STR3ET - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanc", "Noir"]
    },
    {
      id: 3,
      name: "T-Shirt STR3ET Logo",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/85fc12f5-8b43-4eb2-88dc-1d5f016447a5.png",
      description: "T-shirts avec logo STR3ET DAK'ART - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanc", "Noir"]
    },
    {
      id: 4,
      name: "T-Shirt STR3ET Premium",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/4051b895-b09f-4980-b43b-aaf931b8d922.png",
      description: "T-shirts premium noir et blanc avec design exclusif - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanc", "Noir"]
    },
    {
      id: 5,
      name: "T-Shirt STR3ET Blanc",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/3e0aaeca-fc7d-4842-ad3c-d124b9fd1e49.png",
      description: "T-shirts blancs avec logo STR3ET DAK'ART - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Blanc"]
    },
    {
      id: 6,
      name: "T-Shirt STR3ET Dragon",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/ff9c47db-6b4c-4fdb-ad46-3627732a2054.png",
      description: "T-shirt noir avec design dragon rouge au dos - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Noir"]
    },
    {
      id: 7,
      name: "T-Shirt STR3ET Wings",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/5985373c-45f0-4654-b4f2-0ecf9c05fb8c.png",
      description: "T-shirt noir avec ailes et épines rouges au dos - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Noir"]
    },
    {
      id: 8,
      name: "T-Shirt STR3ET Gris",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/768264ee-7842-4752-99cd-49b0bea531a5.png",
      description: "T-shirt gris avec design exclusif STR3ET - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Gris"]
    },
    {
      id: 9,
      name: "T-Shirt STR3ET Dark",
      price: "6 500 FCFA",
      category: "tee-shirts",
      image: "/lovable-uploads/491ed946-62d1-4eb8-aa98-84fa23703460.png",
      description: "T-shirt gris foncé avec design dark au dos - SOLDE",
      sizes: ["S", "M", "L", "XL"],
      colors: ["Gris foncé"]
    }
  ];

  const categories = [
    { id: "all", name: "Tout" },
    { id: "tee-shirts", name: "T-Shirts" },
    { id: "sweats", name: "Sweats & Hoodies" },
    { id: "pantalons", name: "Pantalons" },
    { id: "vestes", name: "Vestes" },
    { id: "shorts", name: "Shorts" },
    { id: "accessoires", name: "Accessoires" }
  ];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleWhatsAppOrder = (product: Product) => {
    const message = `Bonjour, je suis intéressé(e) par le vêtement: ${product.name} - ${product.price}%0A%0ATailles disponibles: ${product.sizes.join(', ')}%0ACouleurs: ${product.colors.join(', ')}`;
    const whatsappUrl = `https://wa.me/221704933820?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6 text-gold">
              BOUTIQUE STR3ET
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre collection complète de vêtements streetwear dakarois. 
              Chaque pièce raconte une histoire, exprime votre style urbain authentique.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`font-heading px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id 
                    ? "bg-gold text-matt-black hover:bg-gold-glow" 
                    : "border-gold text-gold hover:bg-gold/10"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Products Count */}
          <div className="text-center mb-8">
            <p className="font-body text-muted-foreground">
              {filteredProducts.length} vêtement{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="product-card bg-card border-border overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Badge 
                    className="absolute top-4 left-4 bg-red-accent text-white font-heading font-semibold"
                  >
                    {categories.find(c => c.id === product.category)?.name}
                  </Badge>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-semibold mb-2 text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-3 font-body text-sm">
                    {product.description}
                  </p>
                  
                  {/* Sizes */}
                  <div className="mb-3">
                    <span className="text-xs font-heading text-muted-foreground uppercase tracking-wide">Tailles: </span>
                    <span className="text-sm font-body text-foreground">{product.sizes.join(', ')}</span>
                  </div>
                  
                  {/* Colors */}
                  <div className="mb-4">
                    <span className="text-xs font-heading text-muted-foreground uppercase tracking-wide">Couleurs: </span>
                    <span className="text-sm font-body text-foreground">{product.colors.join(', ')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-bold text-gold">
                      {product.price}
                    </span>
                    <Button 
                      onClick={() => handleWhatsAppOrder(product)}
                      className="btn-whatsapp px-4 py-2 font-heading font-medium"
                    >
                      Commander
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* WhatsApp Catalog Link */}
          <div className="text-center mt-16">
            <div className="mb-6">
              <h3 className="font-heading text-2xl font-semibold text-gold mb-4">
                Besoin d'aide pour choisir ?
              </h3>
              <p className="font-body text-muted-foreground">
                Consultez notre catalogue complet sur WhatsApp ou contactez-nous directement
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.open('https://whatsapp.com/channel/0029VbANpUD8fewpjakYBp0h', '_blank')}
                className="btn-whatsapp px-8 py-4 text-lg font-heading font-semibold rounded-full"
              >
                Catalogue WhatsApp
              </Button>
              <Button 
                onClick={() => window.open('https://wa.me/221704933820?text=Bonjour, j\'aimerais des conseils pour choisir mes vêtements STR3ET DAK\'ART', '_blank')}
                variant="outline"
                className="border-gold text-gold hover:bg-gold/10 px-8 py-4 text-lg font-heading font-semibold rounded-full"
              >
                Conseils personnalisés
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Shop;