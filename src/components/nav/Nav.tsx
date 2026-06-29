import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-sage">
              Dr. Tulasi
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection("hero")} className="text-gray-700 hover:text-sage transition">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-sage transition">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-sage transition">
              Services
            </button>
            <button onClick={() => scrollToSection("programs")} className="text-gray-700 hover:text-sage transition">
              Programs
            </button>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <Button className="bg-sage text-white hover:bg-sage/90">
              <a href="tel:+91-99803-88882">Book Now</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button onClick={() => scrollToSection("hero")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Services
            </button>
            <button onClick={() => scrollToSection("programs")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Programs
            </button>
            <Button className="w-full bg-sage text-white">
              <a href="tel:+91-99803-88882">Book Now</a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}