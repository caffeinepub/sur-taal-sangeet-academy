import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SiFacebook, SiInstagram, SiYoutube, SiSpotify } from "react-icons/si";
import { Music2 } from "lucide-react";

export function SocialMedia() {
  const academySocials = [
    { name: "Facebook", icon: SiFacebook, url: "#", color: "hover:text-[#1877F2]" },
    { name: "Instagram", icon: SiInstagram, url: "#", color: "hover:text-[#E4405F]" },
    { name: "YouTube", icon: SiYoutube, url: "#", color: "hover:text-[#FF0000]" },
  ];

  const directorSocials = [
    { name: "Spotify", icon: SiSpotify, url: "#", color: "hover:text-[#1DB954]" },
    { name: "YouTube", icon: SiYoutube, url: "#", color: "hover:text-[#FF0000]" },
    { name: "Instagram", icon: SiInstagram, url: "#", color: "hover:text-[#E4405F]" },
    { name: "Facebook", icon: SiFacebook, url: "#", color: "hover:text-[#1877F2]" },
  ];

  const studentsSocials = [
    { name: "YouTube", icon: SiYoutube, url: "#", color: "hover:text-[#FF0000]" },
    { name: "Instagram", icon: SiInstagram, url: "#", color: "hover:text-[#E4405F]" },
  ];

  return (
    <section id="social-media" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 bg-primary/10 rounded-full border border-primary/30 mb-4">
            <Music2 className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Connect With <span className="text-primary">Us</span>
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground/70">
            Follow us on social media for updates and performances
          </p>
        </div>

        {/* Social Media Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Academy Official */}
          <Card className="bg-card/50 border-primary/20 shadow-gold hover:shadow-gold-lg transition-all">
            <CardHeader className="text-center border-b border-primary/20">
              <CardTitle className="text-2xl font-serif text-primary">
                Sur Taal Sangeet Academy
              </CardTitle>
              <p className="text-sm text-foreground/70">Official Channel</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col gap-3">
                {academySocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="outline"
                      className={`w-full border-primary/30 hover:border-primary justify-start gap-3 ${social.color} transition-colors`}
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <Icon className="w-5 h-5" />
                        {social.name}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Director Personal */}
          <Card className="bg-card/50 border-primary/20 shadow-gold hover:shadow-gold-lg transition-all">
            <CardHeader className="text-center border-b border-primary/20">
              <CardTitle className="text-2xl font-serif text-primary">
                Nilanjan Ray
              </CardTitle>
              <p className="text-sm text-foreground/70">Director's Channel</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col gap-3">
                {directorSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="outline"
                      className={`w-full border-primary/30 hover:border-primary justify-start gap-3 ${social.color} transition-colors`}
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <Icon className="w-5 h-5" />
                        {social.name}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Students Performances */}
          <Card className="bg-card/50 border-primary/20 shadow-gold hover:shadow-gold-lg transition-all">
            <CardHeader className="text-center border-b border-primary/20">
              <CardTitle className="text-2xl font-serif text-primary">
                Student Performances
              </CardTitle>
              <p className="text-sm text-foreground/70">Watch Our Students</p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col gap-3">
                {studentsSocials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="outline"
                      className={`w-full border-primary/30 hover:border-primary justify-start gap-3 ${social.color} transition-colors`}
                      asChild
                    >
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <Icon className="w-5 h-5" />
                        {social.name}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
