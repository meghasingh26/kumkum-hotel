
const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export default function RoomsPage() {
  return (
    <main className="min-h-screen bg-[#f9f5ed] text-[#321b1b]">

      {/* HEADER */}
      
<header className="sticky top-0 z-50 border-b border-[#c4a36a]/30 bg-[#351319] text-[#ead5a5] shadow-lg">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

    <a href="/" className="shrink-0 font-serif text-2xl tracking-[4px] md:text-3xl">
      KUMKUM
      <span className="mt-1 block text-center text-[8px] tracking-[4px]">
        HOTEL & HOSPITALITY
      </span>
    </a>

    <nav className="hidden items-center gap-6 whitespace-nowrap text-sm md:flex">
      <a href="/">Home</a>
      <a href="/rooms">Rooms</a>
      <a href="/restaurant">Restaurant</a>
      <a href="/banquet">Banquet</a>
      <a href="/gallery">Gallery</a>
      <a href="/contact">Contact</a>
    </nav>

    <a
      href="https://wa.me/919950621022?text=Hello%20Kumkum%20Hotel"
      target="_blank"
      rel="noreferrer"
      className="hidden shrink-0 bg-[#d7b777] px-5 py-3 text-xs font-bold text-[#351319] md:block"
    >
      RESERVE NOW
    </a>

    <details className="relative md:hidden">
      <summary className="cursor-pointer list-none p-2 text-3xl">
        ☰
      </summary>

      <nav className="absolute right-0 top-full z-50 mt-4 flex w-56 flex-col gap-5 border border-[#d7b777]/30 bg-[#351319] p-6 text-sm shadow-xl">
        <a href="/">Home</a>
        <a href="/rooms">Rooms</a>
        <a href="/restaurant">Restaurant</a>
        <a href="/banquet">Banquet</a>
        <a href="/gallery">Gallery</a>
        <a href="/contact">Contact</a>

        <a
          href="https://wa.me/919950621022?text=Hello%20Kumkum%20Hotel"
          target="_blank"
          rel="noreferrer"
          className="bg-[#d7b777] px-4 py-3 text-center font-bold text-[#351319]"
        >
          RESERVE NOW
        </a>
      </nav>
    </details>

  </div>
</header>

      {/* HERO */}
      <section
        className="relative flex min-h-[500px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-[#210b10]/65" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="text-xs tracking-[6px] text-[#e5c487]">
            COMFORT • ELEGANCE • HOSPITALITY
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            Our Luxury Rooms
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/80">
            Experience a relaxing and comfortable stay
            at Kumkum Hotel, Kishangarh.
          </p>

          <a
            href={whatsapp("Hello Kumkum Hotel, I want to enquire about room availability and prices.")}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block bg-[#d7b777] px-9 py-4 text-xs font-bold tracking-widest text-[#351319]"
          >
            ENQUIRE ABOUT ROOMS
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 text-center">
        <p className="text-xs tracking-[5px] text-[#a17b42]">
          YOUR COMFORT IS OUR PRIORITY
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-5xl">
          Stay in Comfort
        </h2>

        <div className="mx-auto my-7 h-px w-20 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a]">
          Enjoy a welcoming atmosphere, comfortable
          accommodation and warm hospitality. Contact
          our team to discover room availability,
          amenities and pricing.
        </p>
      </section>

      {/* ROOM FEATURES */}
      <section className="bg-[#efe6d8] px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div className="overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200"
                alt="Comfortable hotel room"
                className="h-[400px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div>
              <p className="text-xs tracking-[5px] text-[#a17b42]">
                A RELAXING EXPERIENCE
              </p>

              <h2 className="mt-5 font-serif text-4xl">
                Designed for Your Comfort
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#76665a]">
                Whether you are visiting Kishangarh
                for business, family travel or a special
                occasion, Kumkum Hotel welcomes you
                with comfortable accommodation.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5 text-sm">
                {[
                  "Air Conditioning",
                  "Comfortable Rooms",
                  "Family Stay",
                  "Parking Facility",
                  "Warm Hospitality",
                  "Easy Enquiry",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="text-[#a17b42]">✦</span>
                    {item}
                  </div>
                ))}
              </div>

              <a
                href={whatsapp("Hello Kumkum Hotel, please share room photographs, facilities and prices.")}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-block bg-[#351319] px-8 py-4 text-xs font-bold tracking-widest text-white"
              >
                GET ROOM DETAILS
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="bg-[#351319] px-6 py-24 text-center text-[#f1dfbd]">
        <p className="text-xs tracking-[5px] text-[#d7b777]">
          PLAN YOUR STAY
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Your Room Awaits
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
          Contact Kumkum Hotel directly for room
          availability, pricing and reservations.
        </p>

        <a
          href={whatsapp("Hello Kumkum Hotel, I would like to book a room. Please share availability and prices.")}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block bg-[#d7b777] px-10 py-5 text-xs font-bold tracking-widest text-[#351319]"
        >
          BOOK THROUGH WHATSAPP
        </a>

        <p className="mt-8 text-sm">
          Call us: +91 99506 21022
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#210b10] px-6 py-12 text-center text-[#e9d5ac]">
        <h2 className="font-serif text-3xl tracking-[7px]">
          KUMKUM
        </h2>

        <p className="mt-4 text-xs tracking-[4px] text-[#d7b777]">
          HOTEL & HOSPITALITY
        </p>

        <p className="mt-7 text-xs text-white/50">
          Kishangarh, Rajasthan, India
        </p>

        <p className="mt-5 text-xs text-white/40">
          © {new Date().getFullYear()} Kumkum Hotel. All Rights Reserved.
        </p>

        <a href="/" className="mt-6 inline-block text-xs text-[#d7b777]">
          BACK TO HOME
        </a>
      </footer>

      {/* WHATSAPP */}
      <a
        href={whatsapp("Hello Kumkum Hotel, I want to enquire about rooms.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#168b50] px-6 py-4 text-sm font-bold text-white shadow-xl"
      >
        WhatsApp ↗
      </a>

    </main>
  );
}
