export function CallToAction() {
  return (
    <section id="cta" className="py-20 px-4 bg-gradient-to-r from-sage via-sage-soft to-clay">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Life?</h2>
        <p className="text-xl mb-8 opacity-90">
          Start your wellness journey today with personalized yoga therapy and guidance from Dr. Tulasi Shetty
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-white text-sage px-8 py-4 rounded-lg hover:bg-gray-100 transition font-bold text-lg">
            <a href="tel:+91-99803-88882">Call Now: +91-99803-88882</a>
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition font-bold text-lg">
            <a href="mailto:tulasi.m.shetty@gmail.com">Email Us</a>
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white/30 grid md:grid-cols-3 gap-8">
          <div>
            <p className="text-sm opacity-75">📍 Location</p>
            <p className="font-semibold">Bengaluru, India</p>
          </div>
          <div>
            <p className="text-sm opacity-75">📞 Phone</p>
            <p className="font-semibold">+91-99803-88882</p>
          </div>
          <div>
            <p className="text-sm opacity-75">✉️ Email</p>
            <p className="font-semibold">tulasi.m.shetty@gmail.com</p>
          </div>
        </div>

        {/* Credits Line */}
        <div className="mt-8 pt-6 border-t border-white/30">
          <p className="text-sm opacity-80">
            Crafted and developed by{" "}
            <a 
              href="https://www.yusuffux.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold hover:text-white transition"
            >
              Yusuffgems
            </a>
            {" "} →{" "}
            <a 
              href="https://www.yusuffux.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold hover:text-white transition"
            >
              www.yusuffux.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}