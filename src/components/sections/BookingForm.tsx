import { useState } from "react";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

export function BookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Yoga Therapy",
    date: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Booking Request:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProgram: ${formData.service}\nPreferred Date: ${formData.date}\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/919980388882?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "Yoga Therapy",
      date: "",
      message: ""
    });
  };

  return (
    <section id="booking" className="w-full py-20 px-4 bg-gradient-to-b from-white to-sand">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side */}
          <div className="pt-8">
            <div className="inline-block bg-sage text-white px-4 py-2 rounded-full text-sm font-bold tracking-wider mb-6">
              BOOK A SESSION
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold text-charcoal mb-4">
              Begin your
            </h2>
            <h3 className="text-5xl md:text-6xl font-display italic text-sage mb-8">
              wellness journey
            </h3>
            
            <p className="text-lg text-soft-gray mb-8 leading-relaxed max-w-md">
              Share a few details and we'll reach out with a tailored consultation slot — in person in Bengaluru or online, wherever you are.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sage flex-shrink-0" />
                <a href="tel:+919980388882" className="text-charcoal hover:text-sage transition">
                  +91 99803 88882
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sage flex-shrink-0" />
                <a href="mailto:tulasi.m.shetty@gmail.com" className="text-charcoal hover:text-sage transition">
                  tulasi.m.shetty@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-sage flex-shrink-0" />
                <span className="text-charcoal">Bengaluru, Karnataka</span>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 99803 88882"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@email.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">Program Interest</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all text-charcoal"
                  >
                    <option>Yoga Therapy</option>
                    <option>Breathwork</option>
                    <option>Marma Therapy</option>
                    <option>Corporate Wellness</option>
                    <option>Teacher Training</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">Anything you'd like to share?</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  maxLength={500}
                  placeholder="Goals, conditions, questions…"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-clay text-white py-4 rounded-full hover:bg-clay/90 transition-all duration-300 font-semibold flex items-center justify-center gap-2 text-lg"
              >
                <Calendar size={20} />
                Request my consultation
              </button>

              <p className="text-center text-xs text-gray-600">
                We respond within 24 hours. On submit, your details auto-confirm via WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}