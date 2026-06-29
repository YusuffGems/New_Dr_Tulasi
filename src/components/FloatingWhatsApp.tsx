import { Phone } from "lucide-react";


// Desktop-only floating WhatsApp + Call. Mobile uses MobileFloatingNav instead.
export function FloatingDesktopCtas() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
      <a
        href="https://wa.me/919980388882?text=Hi%20Dr.%20Tulasi%2C%20I%27d%20like%20to%20book%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => ( { location: "floating", label: "WhatsApp" })}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
        aria-label="Chat with Dr. Tulasi on WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true" fill="currentColor">
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.04 2.264v.114c-.015.99.472 1.977 1.04 2.78 1.118 1.62 2.18 2.5 3.99 3.122.418.143.83.272 1.262.347.43.073.83.073 1.245.143.7.158 1.39-.014 1.733-.745.214-.487.187-.974.115-1.476-.014-.115-.13-.187-.6-.187z" />
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.825.737 5.585 2.137 8.025L0 32l8.225-2.163A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.25c-2.55 0-5.05-.687-7.225-1.987l-.513-.3-5.337 1.4 1.425-5.213-.337-.537A13.18 13.18 0 0 1 2.75 16C2.75 8.7 8.7 2.75 16 2.75S29.25 8.7 29.25 16 23.3 29.25 16 29.25z" />
        </svg>
      </a>
      <a
        href="tel:+919980388882"
        onClick={() => ( { location: "floating", label: "Call" })}
        className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground shadow-soft transition hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
        aria-label="Call Dr. Tulasi"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
