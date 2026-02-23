import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { Heart } from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { label: "About", id: "about" },
    { label: "Courses", id: "courses" },
    { label: "Faculty", id: "faculty" },
    { label: "Gallery", id: "gallery" },
    { label: "Admissions", id: "admissions" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="bg-card border-t border-primary/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About Column */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">
              Sur Taal Sangeet Academy
            </h3>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Premier music and performing arts institute in Gaya, providing 
              structured professional training with certification programs and 
              regular stage performance opportunities.
            </p>
            <p className="text-sm text-foreground/60">
              Affiliated with Surobharati Sangeet Kala Kendra, Kolkata
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-foreground/70">
              <li>Durgabari, Gaya</li>
              <li>Bihar, India</li>
              <li className="pt-2">+91 XXXXX XXXXX</li>
              <li>info@surtaalsangeet.com</li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center justify-center gap-6 mb-8 pb-8 border-b border-primary/20">
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-primary/10 rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
            aria-label="Facebook"
          >
            <SiFacebook className="w-5 h-5" />
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-primary/10 rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
            aria-label="Instagram"
          >
            <SiInstagram className="w-5 h-5" />
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-primary/10 rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
            aria-label="YouTube"
          >
            <SiYoutube className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-foreground/60">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            © 2026. Built with <Heart className="w-4 h-4 text-primary fill-primary inline" /> using{" "}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2">
            Sur Taal Sangeet Academy - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
