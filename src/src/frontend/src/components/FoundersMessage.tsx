import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export function FoundersMessage() {
  return (
    <section id="founders-message" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-card via-primary/5 to-card border-primary/30 shadow-gold-lg overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Side */}
                <div className="relative h-[400px] md:h-auto">
                  <img
                    src="/assets/generated/director-nilanjan.dim_400x400.jpg"
                    alt="Director Nilanjan Ray"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50 md:to-card"></div>
                </div>

                {/* Message Side */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <Quote className="w-12 h-12 text-primary/30" />
                  </div>
                  
                  <h3 className="text-3xl font-serif font-bold text-foreground mb-6">
                    A Message from the <span className="text-primary">Director</span>
                  </h3>
                  
                  <blockquote className="text-lg text-foreground/80 leading-relaxed mb-8 italic">
                    "At Sur Taal Sangeet Academy, we believe every child has rhythm within. 
                    Our goal is to guide them towards excellence through dedication, discipline, 
                    and performance opportunities. Music and dance are not just skills—they are 
                    pathways to confidence, creativity, and cultural understanding."
                  </blockquote>
                  
                  <div className="border-t border-primary/20 pt-6">
                    <p className="font-serif font-bold text-xl text-primary mb-1">
                      Nilanjan Ray
                    </p>
                    <p className="text-foreground/70">
                      Director, Sur Taal Sangeet Academy
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
