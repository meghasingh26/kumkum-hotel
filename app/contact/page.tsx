
const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Kumkum+Hotel+Kishangarh+Rajasthan";

export default function ContactPage() {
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
        className="relative flex min-h-[430px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-[#210b10]/75" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="text-xs tracking-[6px] text-[#e5c487]">
            WE ARE HERE FOR YOU
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/80">
            We would love to hear from you.
            Get in touch with Kumkum Hotel, Kishangarh.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 text-center">
        <p className="text-xs tracking-[5px] text-[#a17b42]">
          GET IN TOUCH
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          We Look Forward to
          <span className="block italic text-[#9b7041]">
            Welcoming You
          </span>
        </h2>

        <div className="mx-auto my-8 h-px w-24 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a]">
          Whether you are planning a comfortable stay,
          a dining experience or a special celebration,
          our team is ready to assist you.
        </p>
      </section>

      {/* CONTACT CARDS */}
      <section className="bg-[#efe6d8] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">

          {/* PHONE */}
          <div className="bg-[#fbf8f1] p-10 text-center shadow-sm transition hover:-translate-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#351319] text-3xl text-[#e5c487]">
              ☎
            </div>

            <h3 className="mt-7 font-serif text-2xl">
              Call Us
            </h3>

            <p className="mt-4 text-sm text-[#76665a]">
              Speak directly with our hotel team.
            </p>

            <p className="mt-5 font-serif text-xl">
              +91 99506 21022
            </p>

            <a
              href="tel:+919950621022"
              className="mt-7 inline-block bg-[#351319] px-8 py-4 text-xs font-bold tracking-widest text-white hover:bg-[#60303a]"
            >
              CALL NOW
            </a>
          </div>

          {/* WHATSAPP */}
          <div className="bg-[#fbf8f1] p-10 text-center shadow-sm transition hover:-translate-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#21834c] text-3xl text-white">
              ☏
            </div>

            <h3 className="mt-7 font-serif text-2xl">
              WhatsApp Us
            </h3>

            <p className="mt-4 text-sm text-[#76665a]">
              Enquire about rooms, food and events.
            </p>

            <p className="mt-5 font-serif text-xl">
              Quick Enquiries
            </p>

            <a
              href={whatsapp("Hello Kumkum Hotel! I would like to enquire about your hotel, rooms and facilities.")}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-block bg-[#21834c] px-8 py-4 text-xs font-bold tracking-widest text-white hover:bg-[#176d3c]"
            >
              CHAT WITH US
            </a>
          </div>

          {/* LOCATION */}
          <div className="bg-[#fbf8f1] p-10 text-center shadow-sm transition hover:-translate-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#351319] text-3xl text-[#e5c487]">
              ⌖
            </div>

            <h3 className="mt-7 font-serif text-2xl">
              Visit Us
            </h3>

            <p className="mt-4 text-sm text-[#76665a]">
              Find us in Kishangarh, Rajasthan.
            </p>

            <p className="mt-5 font-serif text-lg">
              Kishangarh
            </p>

            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-block bg-[#351319] px-8 py-4 text-xs font-bold tracking-widest text-white hover:bg-[#60303a]"
            >
              GET DIRECTIONS
            </a>
          </div>

        </div>
      </section>

      {/* MAP */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              FIND OUR LOCATION
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Visit Kumkum Hotel
            </h2>

            <p className="mt-5 text-sm text-[#76665a]">
              Kishangarh, Rajasthan, India
            </p>
          </div>

          <div className="overflow-hidden border-[6px] border-white shadow-xl">
            <iframe
              title="Kumkum Hotel Kishangarh Map"
              src="https://maps.google.com/maps?q=Kumkum%20Hotel%20Kishangarh%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="mt-8 text-center">
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-[#351319] px-9 py-4 text-xs font-bold tracking-widest hover:bg-[#351319] hover:text-white"
            >
              OPEN GOOGLE MAPS ↗
            </a>
          </div>

        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="bg-[#351319] px-6 py-28 text-center text-[#f1dfbd]">
        <p className="text-xs tracking-[5px] text-[#d7b777]">
          YOUR EXPERIENCE AWAITS
        </p>

        <h2 className="mt-7 font-serif text-4xl md:text-6xl">
          Let's Make It Memorable
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/70">
          Contact Kumkum Hotel today for room reservations,
          restaurant enquiries and banquet bookings.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <a
            href={whatsapp("Hello Kumkum Hotel, I would like to make a reservation. Please share availability and prices.")}
            target="_blank"
            rel="noreferrer"
            className="bg-[#d7b777] px-9 py-5 text-xs font-bold tracking-widest text-[#351319] hover:bg-white"
          >
            ENQUIRE ON WHATSAPP
          </a>

          <a
            href="tel:+919950621022"
            className="border border-[#d7b777] px-9 py-5 text-xs font-bold tracking-widest text-white hover:bg-white hover:text-[#351319]"
          >
            CALL HOTEL
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#210b10] px-6 py-14 text-center text-[#e9d5ac]">
        <h2 className="font-serif text-3xl tracking-[7px]">
          KUMKUM
        </h2>

        <p className="mt-3 text-[10px] tracking-[5px] text-[#d7b777]">
          HOTEL & HOSPITALITY
        </p>

        <p className="mt-7 text-xs text-white/50">
          Kishangarh, Rajasthan, India
        </p>

        <p className="mt-3 text-xs text-white/50">
          +91 99506 21022
        </p>

        <div className="mx-auto my-8 h-px max-w-xs bg-[#d7b777]/30" />

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Kumkum Hotel. All Rights Reserved.
        </p>

        <a href="/" className="mt-6 inline-block text-xs text-[#d7b777]">
          BACK TO HOME
        </a>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp("Hello Kumkum Hotel, I would like more information.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Kumkum Hotel on WhatsApp"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#168b50] px-6 py-4 text-sm font-bold text-white shadow-2xl transition hover:scale-110"
      >
        WhatsApp ↗
      </a>

    </main>
  );
}
