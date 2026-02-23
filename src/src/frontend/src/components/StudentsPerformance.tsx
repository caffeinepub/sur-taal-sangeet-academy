import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Award, Video, Image as ImageIcon } from "lucide-react";

export function StudentsPerformance() {
  const [activeTab, setActiveTab] = useState("stage");

  const categories = [
    { id: "stage", label: "Stage Performances", icon: Video },
    { id: "competition", label: "Competitions", icon: Award },
    { id: "achievements", label: "Achievements", icon: Award },
  ];

  const performances = {
    stage: [
      {
        title: "Annual Function 2025",
        image: "/assets/generated/gallery-dance-performance.dim_800x600.jpg",
        description: "Classical dance performance",
      },
      {
        title: "Vocal Music Recital",
        image: "/assets/generated/gallery-class-1.dim_800x600.jpg",
        description: "Group vocal performance",
      },
      {
        title: "Tabla Solo",
        image: "/assets/generated/gallery-tabla-practice.dim_800x600.jpg",
        description: "Advanced tabla performance",
      },
    ],
    competition: [
      {
        title: "District Music Competition 2025",
        image: "/assets/generated/event-certificate-ceremony.dim_800x600.jpg",
        description: "Multiple students won prizes",
      },
    ],
    achievements: [
      {
        title: "Certificate Distribution 2025",
        image: "/assets/generated/event-certificate-ceremony.dim_800x600.jpg",
        description: "Annual certification ceremony",
      },
    ],
  };

  return (
    <section id="students-performance" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full border border-primary/30 mb-4">
            <Video className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Students <span className="text-primary">Performances</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground/70">
            Showcasing talent and dedication of our students
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-card/50 border border-primary/20">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {category.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {Object.entries(performances).map(([key, items]) => (
            <TabsContent key={key} value={key} className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item, index) => (
                  <Card
                    key={index}
                    className="bg-card/50 border-primary/20 shadow-gold hover:shadow-gold-lg transition-all hover:-translate-y-2 overflow-hidden group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-foreground/70">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Video Placeholder */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-card/50 border-primary/20 shadow-gold overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <div className="text-center">
                  <Video className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-foreground/70">
                    Performance videos coming soon
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
