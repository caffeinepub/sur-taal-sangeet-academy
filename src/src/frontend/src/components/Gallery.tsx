import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Image as ImageIcon } from "lucide-react";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "class", label: "Class Photos" },
    { id: "performance", label: "Stage Performances" },
    { id: "practice", label: "Practice Sessions" },
    { id: "ceremony", label: "Ceremonies" },
  ];

  const galleryItems = [
    {
      image: "/assets/generated/gallery-class-1.dim_800x600.jpg",
      title: "Vocal Music Class",
      category: "class",
    },
    {
      image: "/assets/generated/gallery-dance-performance.dim_800x600.jpg",
      title: "Classical Dance Performance",
      category: "performance",
    },
    {
      image: "/assets/generated/gallery-tabla-practice.dim_800x600.jpg",
      title: "Tabla Practice Session",
      category: "practice",
    },
    {
      image: "/assets/generated/event-certificate-ceremony.dim_800x600.jpg",
      title: "Certificate Distribution",
      category: "ceremony",
    },
    {
      image: "/assets/generated/hero-performance.dim_1920x1080.jpg",
      title: "Group Performance",
      category: "performance",
    },
  ];

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full border border-primary/30 mb-4">
            <ImageIcon className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Photo <span className="text-primary">Gallery</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground/70">
            Moments captured from our academy life
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12 bg-card/50 border border-primary/20">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <Card
                key={index}
                className="bg-card/50 border-primary/20 shadow-gold hover:shadow-gold-lg transition-all hover:-translate-y-2 overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <p className="text-foreground font-serif font-bold text-lg">
                      {item.title}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
