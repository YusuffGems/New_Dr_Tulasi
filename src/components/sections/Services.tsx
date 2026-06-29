export function Services() {
  const services = [
    {
      icon: "🧘",
      title: "Yoga Therapy",
      description: "Personalized yoga therapy for physical and mental wellness"
    },
    {
      icon: "🌬️",
      title: "Breathwork",
      description: "Pranayama techniques for stress relief and vitality"
    },
    {
      icon: "💆",
      title: "Marma Therapy",
      description: "Ancient healing points activation for holistic wellness"
    },
    {
      icon: "🏢",
      title: "Corporate Wellness",
      description: "Programs designed for employee health and productivity"
    },
    {
      icon: "👨‍🏫",
      title: "Teacher Training",
      description: "Comprehensive certification programs for yoga teachers"
    },
    {
      icon: "🌿",
      title: "Herbal Therapy",
      description: "Natural healing with ayurvedic herbs and wellness"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-charcoal mb-12 text-center">Our Services</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition hover:border-t-4 hover:border-sage">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-charcoal mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}