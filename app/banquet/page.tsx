
const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export default function BanquetPage() {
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
        className="relative flex min-h-[580px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-[#210b10]/70" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="text-xs tracking-[6px] text-[#e5c487]">
            CELEBRATE YOUR SPECIAL MOMENTS
          </p>

          <h1 className="mt-7 font-serif text-5xl leading-tight md:text-7xl">
            Celebrate in
            <span className="block italic text-[#e5c487]">
              Royal Elegance
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/80">
            Make your weddings, celebrations and special
            occasions memorable at Kumkum Hotel, Kishangarh.
          </p>

          <a
            href={whatsapp("Hello Kumkum Hotel, I want to enquire about banquet booking. Please share details and packages.")}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block bg-[#d7b777] px-10 py-5 text-xs font-bold tracking-widest text-[#351319]"
          >
            ENQUIRE FOR BOOKINGS
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 text-center">
        <p className="text-xs tracking-[5px] text-[#a17b42]">
          YOUR CELEBRATION DESTINATION
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Moments Worth Celebrating
        </h2>

        <div className="mx-auto my-8 h-px w-24 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a]">
          Every celebration deserves a beautiful setting.
          Whether it is a wedding, engagement, birthday or
          family gathering, Kumkum Hotel welcomes you to
          celebrate your special occasions with us.
        </p>
      </section>

      {/* BANQUET */}
      <section className="bg-[#efe6d8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div className="overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200"
              alt="Elegant banquet celebration"
              className="h-[430px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              A BEAUTIFUL PLACE FOR EVERY OCCASION
            </p>

            <h2 className="mt-6 font-serif text-4xl md:text-5xl">
              Your Events, Our Hospitality
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#76665a]">
              Create wonderful memories with family and
              friends. Our hotel offers a setting for
              special occasions and celebrations.
              Contact our team to discuss your event
              requirements and available arrangements.
            </p>

            <a
              href={whatsapp("Hello Kumkum Hotel, please share your banquet hall details and booking packages.")}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-block bg-[#351319] px-9 py-4 text-xs font-bold tracking-widest text-white"
            >
              DISCUSS YOUR EVENT
            </a>
          </div>

        </div>
      </section>

      {/* OCCASIONS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              MAKE EVERY MOMENT SPECIAL
            </p>

            <h2 className="mt-6 font-serif text-4xl md:text-6xl">
              Celebrate Every Occasion
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                name: "Weddings",
                image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
              },
              {
                name: "Engagements",
                image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
              },
              {
                name: "Birthday Parties",
                image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800",
              },
              {
                name: "Family Functions",
                image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800",
              },
            ].map((event) => (
              <article
                key={event.name}
                className="group overflow-hidden bg-[#efe6d8] shadow-sm"
              >
                <div className="overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <h3 className="px-5 py-7 text-center font-serif text-2xl">
                  {event.name}
                </h3>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* GARDEN */}
      <section className="bg-[#efe6d8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              BEAUTIFUL OUTDOOR MOMENTS
            </p>

            <h2 className="mt-6 font-serif text-4xl md:text-5xl">
              Celebrate Under the Open Sky
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#76665a]">
              Explore outdoor celebration possibilities
              at Kumkum Hotel. Contact us to enquire about
              garden availability and event arrangements.
            </p>

            <a
              href={whatsapp("Hello Kumkum Hotel, I want to enquire about garden event bookings.")}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-block bg-[#351319] px-9 py-4 text-xs font-bold tracking-widest text-white"
            >
              ENQUIRE ABOUT GARDEN
            </a>
          </div>

          <div className="overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200"
              alt="Outdoor garden celebration"
              className="h-[400px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#351319] px-6 py-28 text-center text-[#f1dfbd]">

        <p className="text-xs tracking-[5px] text-[#d7b777]">
          LET'S PLAN SOMETHING BEAUTIFUL
        </p>

        <h2 className="mt-7 font-serif text-4xl md:text-6xl">
          Your Celebration Starts Here
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
          Get in touch with our team to discuss your
          event, availability and booking details.
        </p>

        <a
          href={whatsapp("Hello Kumkum Hotel, I want to plan an event. Please contact me with banquet availability and packages.")}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block bg-[#d7b777] px-10 py-5 text-xs font-bold tracking-widest text-[#351319]"
        >
          BOOK YOUR EVENT
        </a>

        <p className="mt-8 text-sm">
          Call: +91 99506 21022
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
        href={whatsapp("Hello Kumkum Hotel, I have an event booking enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Kumkum Hotel"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#168b50] px-6 py-4 text-sm font-bold text-white shadow-xl"
      >
        WhatsApp ↗
      </a>

    </main>
  );
}
