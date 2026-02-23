import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Drum, Guitar, Sparkles } from "lucide-react";

export function Courses() {
  const musicCourses = [
    {
      icon: Music,
      name: "Vocal Music",
      description: "Classical & Light Music",
      category: "Music",
    },
    {
      icon: Drum,
      name: "Tabla",
      description: "Traditional Percussion",
      category: "Music",
    },
    {
      icon: Guitar,
      name: "Guitar",
      description: "Acoustic & Classical",
      category: "Music",
    },
  ];

  const danceCourses = [
    {
      icon: Sparkles,
      name: "Classical Dance",
      description: "Traditional Indian Forms",
      category: "Dance",
    },
    {
      icon: Sparkles,
      name: "Bollywood Dance",
      description: "Contemporary Film Dance",
      category: "Dance",
    },
    {
      icon: Sparkles,
      name: "Folk Dance",
      description: "Regional Traditional Dance",
      category: "Dance",
    },
    {
      icon: Sparkles,
      name: "Semi-Classical",
      description: "Fusion & Semi-Classical Forms",
      category: "Dance",
    },
  ];

  return (
    <section id="courses" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full border border-primary/30 mb-4">
            <Music className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Our <span className="text-primary">Courses</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground/70">
            Comprehensive training in music and dance for all age groups
          </p>
        </div>

        {/* Music Courses */}
        <div className="mb-16">
          <h3 className="text-3xl font-serif font-bold text-center mb-8 text-primary">
            Music Courses
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {musicCourses.map((course, index) => {
              const Icon = course.icon;
              return (
                <Card 
                  key={index}
                  className="bg-card/50 border-primary/20 hover:border-primary/50 shadow-gold hover:shadow-gold-lg transition-all hover:-translate-y-2 group"
                >
                  <CardContent className="p-8 text-center">
                    <div className="mb-6 flex justify-center">
                      <div className="p-6 bg-primary/10 rounded-full border-2 border-primary/30 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                        <Icon className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                    <h4 className="text-2xl font-serif font-bold text-foreground mb-2">
                      {course.name}
                    </h4>
                    <p className="text-foreground/70 mb-4">{course.description}</p>
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                      {course.category}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Dance Courses */}
        <div className="mb-12">
          <h3 className="text-3xl font-serif font-bold text-center mb-8 text-primary">
            Dance Courses
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {danceCourses.map((course, index) => {
              const Icon = course.icon;
              return (
                <Card 
                  key={index}
                  className="bg-card/50 border-primary/20 hover:border-primary/50 shadow-gold hover:shadow-gold-lg transition-all hover:-translate-y-2 group"
                >
                  <CardContent className="p-8 text-center">
                    <div className="mb-6 flex justify-center">
                      <div className="p-6 bg-primary/10 rounded-full border-2 border-primary/30 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                        <Icon className="w-12 h-12 text-primary" />
                      </div>
                    </div>
                    <h4 className="text-xl font-serif font-bold text-foreground mb-2">
                      {course.name}
                    </h4>
                    <p className="text-sm text-foreground/70">{course.description}</p>
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 mt-4">
                      {course.category}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Certification Note */}
        <div className="max-w-3xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/30 shadow-gold">
            <CardContent className="p-8 text-center">
              <p className="text-lg font-semibold text-foreground">
                <span className="text-primary">🎓 Certified Examination</span> under 
                Surobharati Sangeet Kala Kendra, Kolkata
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
