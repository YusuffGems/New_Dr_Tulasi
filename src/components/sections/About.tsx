export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-charcoal mb-12 text-center">About Dr. Tulasi Shetty</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-sage/10 h-96 rounded-2xl flex items-center justify-center text-gray-400">
            [Profile Image]
          </div>
          
          <div>
            <p className="text-lg text-gray-700 mb-6">
              With over 15 years of experience in yoga therapy and wellness, Dr. Tulasi Shetty is an internationally certified yoga ambassador dedicated to transforming lives through the science of yoga.
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-sage text-xl">✓</span>
                <span className="text-gray-700">International Yoga Ambassador</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage text-xl">✓</span>
                <span className="text-gray-700">Certified Marma Therapist</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage text-xl">✓</span>
                <span className="text-gray-700">Corporate Wellness Expert</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage text-xl">✓</span>
                <span className="text-gray-700">500+ Students Trained</span>
              </li>
            </ul>
            
            <button className="bg-sage text-white px-8 py-3 rounded-lg hover:bg-sage/90 transition font-semibold">
              <a href="tel:+91-99803-88882">Get in Touch</a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}