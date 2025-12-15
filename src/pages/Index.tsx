import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AdvantagesSection } from "@/components/AdvantagesSection";
import { CoursesSection } from "@/components/CoursesSection";
import { TeachersSection } from "@/components/TeachersSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactsSection } from "@/components/ContactsSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AdvantagesSection />
        <CoursesSection />
        <TeachersSection />
        <TestimonialsSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
