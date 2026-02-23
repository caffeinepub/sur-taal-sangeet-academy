import { Toaster } from "@/components/ui/sonner";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Courses } from "./components/Courses";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Faculty } from "./components/Faculty";
import { StudentsPerformance } from "./components/StudentsPerformance";
import { Gallery } from "./components/Gallery";
import { Admissions } from "./components/Admissions";
import { RegistrationForm } from "./components/RegistrationForm";
import { FoundersMessage } from "./components/FoundersMessage";
import { Testimonials } from "./components/Testimonials";
import { SocialMedia } from "./components/SocialMedia";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Faculty />
        <StudentsPerformance />
        <Gallery />
        <Admissions />
        <RegistrationForm />
        <FoundersMessage />
        <Testimonials />
        <SocialMedia />
        <Contact />
      </main>

      <Footer />
      
      <Toaster 
        theme="dark" 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'oklch(var(--card))',
            border: '1px solid oklch(var(--primary) / 0.2)',
            color: 'oklch(var(--foreground))',
          },
        }}
      />
    </div>
  );
}

export default App;
