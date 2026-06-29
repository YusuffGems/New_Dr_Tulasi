import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-secondary/10 pt-24 md:pt-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-sage/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-clay/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-12 md:py-24">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage/10 px-4 py-2">
            <Leaf className="h-4 w-4 text-sage" />
            <span className="text-xs font-medium uppercase tracking-widest text-sage">
              Transform Through Yoga Therapy
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-tight text-foreground">
            Heal your mind,
            <br />
            <span className="italic text-sage">restore</span> your body
          </h1>

          <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Personalised yoga therapy, breathwork and marma healing for chronic
            conditions, stress relief and holistic wellness. 15+ years of
            practice. International certification.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a href="#contact">
              <Button
                size="lg"
                className="bg-sage hover:bg-sage/90 text-white gap-2"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>

            <a href="#services">
              <Button
                size="lg"
                variant="outline"
                className="border-sage text-sage hover:bg-sage/5"
              >
                Explore Services
              </Button>
            </a>
          </div>

          {/* Trust badges */}
          <div className="pt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sage" />
              <span>15+ Years Experience</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sage" />
              <span>100+ Clients Transformed</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sage" />
              <span>International Certification</span>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-24 relative h-96 md:h-[32rem] rounded-2xl overflow-hidden bg-gradient-to-br from-sage/20 to-clay/20 border border-sage/20 shadow-soft">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-3 text-muted-foreground">
              <div className="h-16 w-16 rounded-full bg-sage/10 mx-auto" />
              <p className="text-sm">Hero Image Placeholder</p>
              <p className="text-xs">
                Replace with Dr. Tulasi's therapy image
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}