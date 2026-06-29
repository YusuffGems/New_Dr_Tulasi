import { Nav } from "./components/nav/Nav";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Services } from "./components/sections/Services";
import { Programs } from "./components/sections/Programs";
import { Testimonials } from "./components/sections/Testimonials";
import { CallToAction } from "./components/sections/CallToAction";
import { BookingSection } from "./components/sections/BookingForm";
import { FloatingDesktopCtas } from "./components/FloatingWhatsApp";




export default function App() {
  return (
    <div className="bg-background font-sans text-foreground">
      <Nav />
      
      <section id="hero">
        <Hero />
      </section>
      
      <section id="about">
        <About />
      </section>
      
      <section id="services">
        <Services />
      </section>
      
      <section id="programs">
        <Programs />
      </section>
      
      <section id="testimonials">
        <Testimonials />
      </section>
       {/* Booking Section - Appears Below Footer */}
      <BookingSection />
      
      <section id="cta">
        <CallToAction />
      </section>

     

      {/* Floating Buttons & Booking Form */}
      
      <FloatingDesktopCtas/>
      
    </div>
  );
}