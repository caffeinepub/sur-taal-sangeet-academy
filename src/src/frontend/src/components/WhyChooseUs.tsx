import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Star, Calendar, Heart, BookOpen, Trophy } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Affiliated & Certified Institute",
      description: "Recognized by Surobharati Sangeet Kala Kendra, Kolkata",
    },
    {
      icon: Users,
      title: "Experienced Faculty",
      description: "Learn from accomplished musicians and dancers",
    },
    {
      icon: Star,
      title: "Regular Stage Performances",
      description: "Opportunities to perform and build confidence",
    },
    {
      icon: Calendar,
      title: "Annual Function & Cultural Events",
      description: "Showcase your talent at our grand annual function",
    },
    {
      icon: Heart,
      title: "Personal Attention to Every Student",
      description: "Small batch sizes for focused learning",
    },
    {
      icon: BookOpen,
      title: "Structured Curriculum",
      description: "Progressive learning path from beginner to advanced",
    },
    {
      icon: Trophy,
      title: "Exam & Certificate Facility",
      description: "Formal examinations and recognized certifications",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full border border-primary/30 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground/70">
            Excellence in music education with tradition and innovation
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="bg-card/50 border-primary/20 hover:border-primary/50 shadow-gold hover:shadow-gold-lg transition-all hover:-translate-y-2 group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg border border-primary/30 group-hover:bg-primary/20 group-hover:scale-110 transition-all shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-foreground mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-foreground/70">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
