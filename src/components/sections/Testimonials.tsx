export function Testimonials() {
  const testimonials = [
    {
      name: "Priya Kumar",
      role: "Software Engineer",
      text: "Dr. Tulasi's yoga therapy completely transformed my stress levels. I feel more balanced and energized than ever!",
      rating: 5
    },
    {
      name: "Rajesh Sharma",
      role: "Business Owner",
      text: "The corporate wellness program brought amazing results to our team. Highly recommended!",
      rating: 5
    },
    {
      name: "Anjali Patel",
      role: "Teacher",
      text: "Her teaching methodology is exceptional. I've learned so much and feel more confident in my practice.",
      rating: 5
    },
    {
      name: "Vikram Singh",
      role: "Retired",
      text: "At 60, I never thought I could feel this flexible and healthy. Thank you Dr. Tulasi!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-ivory">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-charcoal mb-12 text-center">What Our Clients Say</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-md">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <span key={j} className="text-clay text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <div className="font-bold text-charcoal">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-sage to-sage-soft rounded-2xl p-12 text-white text-center">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold">500+</div>
              <p>Happy Clients</p>
            </div>
            <div>
              <div className="text-4xl font-bold">15+</div>
              <p>Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold">50+</div>
              <p>Teachers Trained</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}