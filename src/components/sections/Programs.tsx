export function Programs() {
  const programs = [
    {
      title: "Therapeutic Yoga",
      duration: "8 weeks",
      description: "Comprehensive program for physical and mental health"
    },
    {
      title: "Women's Wellness",
      duration: "6 weeks",
      description: "Specialized program for women's health at every stage"
    },
    {
      title: "Corporate Stress Relief",
      duration: "4 weeks",
      description: "Intensive stress management for busy professionals"
    },
    {
      title: "Senior Mobility",
      duration: "6 weeks",
      description: "Gentle yoga for improved flexibility and strength"
    }
  ];

  return (
    <section id="programs" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-charcoal mb-12 text-center">Wellness Programs</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, i) => (
            <div key={i} className="bg-gradient-to-br from-sage/10 to-clay/10 rounded-2xl p-8 border border-sage/20">
              <div className="inline-block bg-sage text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {program.duration}
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-3">{program.title}</h3>
              <p className="text-gray-700 mb-6">{program.description}</p>
              <button className="text-sage font-semibold hover:text-sage/80 transition">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}