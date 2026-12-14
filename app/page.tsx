
"use client";

import { useState } from "react";

const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const images = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000",
  rooms: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
  restaurant: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000",
  banquet: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1000",
  garden: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000",
};

const facilities = [
  {
    number: "01",
    name: "Luxury Rooms",
    description: "Relax, refresh and enjoy a comfortable stay.",
    image: images.rooms,
    message: "Hello Kumkum Hotel, please share room details and prices.",
    link: "/rooms",
  },
  {
    number: "02",
    name: "Restaurant",
    description: "Enjoy memorable dining and warm hospitality.",
    image: images.restaurant,
    message: "Hello, please share your restaurant details.",
    link: "/restaurant",
  },
  {
    number: "03",
    name: "Banquet Hall",
    description: "A beautiful venue for your special celebrations.",
    image: images.banquet,
    message: "Hello, I want to enquire about banquet booking.",
    link: "/banquet",
  },
  {
    number: "04",
    name: "Garden",
    description: "Beautiful outdoor spaces for memorable occasions.",
    image: images.garden,
    message: "Hello, please share your garden event facilities.",
    link: "/banquet",
  },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Rooms", href: "/rooms" },
  { name: "Restaurant", href: "/restaurant" },
  { name: "Banquet", href: "/banquet" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden bg-[#f9f5ed] text-[#321b1b]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#c4a36a]/30 bg-[#351319]/95 text-[#ead5a5] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a href="/" className="font-serif text-3xl tracking-[5px]">
            KUMKUM
            <span className="mt-1 block text-center text-[9px] tracking-[5px]">
              HOTEL & HOSPITALITY
            </span>
          </a>

          <button
            className="text-3xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav
            className={`${
              menuOpen ? "flex" : "hidden"
            } absolute left-0 top-full w-full flex-col gap-6 bg-[#351319] px-6 py-8 text-sm md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0`}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-white"
              >
                {item.name}
              </a>
            ))}

            <a
              href={whatsapp(
                "Hello Kumkum Hotel, I want to make a booking enquiry."
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="bg-[#d7b777] px-6 py-3 text-center text-xs font-bold tracking-wider text-[#351319] transition hover:bg-white"
            >
              RESERVE NOW
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[720px] items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url("${images.hero}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#210b10]/85 via-[#210b10]/50 to-[#210b10]/30" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-center text-white">

          <div className="mx-auto mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#d7b777]" />

            <p className="text-xs tracking-[6px] text-[#e9ca8d]">
              THE ART OF INDIAN HOSPITALITY
            </p>

            <span className="h-px w-12 bg-[#d7b777]" />
          </div>

          <h1 className="font-serif text-5xl leading-tight md:text-7xl lg:text-8xl">
            Experience
            <span className="block italic text-[#e5c487]">
              Royal Comfort
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/85 md:text-lg">
            Welcome to Kumkum Hotel, Kishangarh.
            Discover a welcoming destination for comfortable stays,
            delightful dining and unforgettable celebrations.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <a
              href="#facilities"
              className="bg-[#d7b777] px-9 py-4 text-xs font-bold tracking-widest text-[#351319] transition hover:bg-white"
            >
              DISCOVER OUR SERVICES
            </a>

            <a
              href="#about"
              className="border border-white/70 px-9 py-4 text-xs tracking-widest transition hover:bg-white hover:text-[#351319]"
            >
              EXPLORE HOTEL
            </a>

          </div>

          <p className="mt-16 text-xs tracking-[5px] text-[#e5c487]">
            KISHANGARH · RAJASTHAN
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="relative px-6 py-28 text-center">

        <p className="text-xs tracking-[5px] text-[#a17b42]">
          WELCOME TO KUMKUM
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          A Place to Stay,
          <span className="block italic text-[#9b7041]">
            A Place to Celebrate
          </span>
        </h2>

        <div className="mx-auto my-8 h-px w-24 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a] md:text-base">
          At Kumkum Hotel, hospitality is about creating welcoming
          experiences. Whether you are visiting Kishangarh for a
          relaxing stay, enjoying a meal or planning a special
          celebration, we look forward to welcoming you.
        </p>

      </section>

      {/* FACILITIES */}
      <section id="facilities" className="bg-[#efe6d8] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <p className="text-xs tracking-[5px] text-[#a17b42]">
              EXPERIENCE OUR HOSPITALITY
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Discover Our Facilities
            </h2>

            <div className="mx-auto mt-7 h-px w-20 bg-[#c6a56c]" />

          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {facilities.map((facility) => (
              <article
                key={facility.number}
                className="group bg-[#fbf8f1] shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >

                <a href={facility.link}>
                  <div className="relative overflow-hidden">

                    <img
                      src={facility.image}
                      alt={facility.name}
                      className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 bg-[#351319] px-4 py-2 text-xs text-[#e9ca8d]">
                      {facility.number}
                    </span>

                  </div>
                </a>

                <div className="p-7">

                  <h3 className="font-serif text-2xl">
                    {facility.name}
                  </h3>

                  <p className="mt-4 min-h-12 text-sm leading-6 text-[#827165]">
                    {facility.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4">

                    <a
                      href={facility.link}
                      className="border-b border-[#b18b51] pb-2 text-xs font-bold tracking-widest text-[#7d2831]"
                    >
                      EXPLORE →
                    </a>

                    <a
                      href={whatsapp(facility.message)}
                      target="_blank"
                      rel="noreferrer"
                      className="border-b border-[#b18b51] pb-2 text-xs font-bold tracking-widest text-[#7d2831]"
                    >
                      ENQUIRE
                    </a>

                  </div>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CELEBRATIONS */}
      <section className="relative bg-[#351319] px-6 py-32 text-center text-[#f1dfbd]">

        <div className="mx-auto max-w-4xl">

          <p className="text-xs tracking-[6px] text-[#d7b777]">
            YOUR SPECIAL MOMENTS
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight md:text-6xl">
            Celebrate Life's
            <span className="block italic text-[#d7b777]">
              Beautiful Moments
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/70">
            From family gatherings to weddings and special occasions,
            make every celebration memorable with Kumkum Hotel.
          </p>

          <a
            href={whatsapp(
              "Hello Kumkum Hotel, please share your wedding and event packages."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block bg-[#d7b777] px-10 py-4 text-xs font-bold tracking-widest text-[#351319] transition hover:bg-white"
          >
            PLAN YOUR CELEBRATION
          </a>

        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-6 py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="text-xs tracking-[5px] text-[#a17b42]">
              VISUAL JOURNEY
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Moments at Kumkum
            </h2>

          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            {facilities.map((facility) => (
              <div
                key={facility.name}
                className="overflow-hidden"
              >
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="h-64 w-full object-cover transition duration-700 hover:scale-110 md:h-80"
                />
              </div>
            ))}

          </div>

          <div className="mt-10 text-center">
            <a
              href="/gallery"
              className="inline-block border border-[#351319] px-8 py-4 text-xs font-bold tracking-widest transition hover:bg-[#351319] hover:text-white"
            >
              VIEW FULL GALLERY
            </a>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#efe6d8] px-6 py-24 text-center">

        <p className="text-xs tracking-[5px] text-[#a17b42]">
          WE LOOK FORWARD TO WELCOMING YOU
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Get in Touch
        </h2>

        <p className="mt-8 text-sm text-[#76665a]">
          Kumkum Hotel, Kishangarh, Rajasthan, India
        </p>

        <p className="mt-4 font-serif text-2xl">
          +91 99506 21022
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a
            href="tel:+919950621022"
            className="bg-[#351319] px-9 py-4 text-xs font-bold tracking-widest text-white"
          >
            CALL US
          </a>

          <a
            href={whatsapp("Hello Kumkum Hotel, I would like to make an enquiry.")}
            target="_blank"
            rel="noreferrer"
            className="bg-[#21834c] px-9 py-4 text-xs font-bold tracking-widest text-white"
          >
            WHATSAPP
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Kumkum+Hotel+Kishangarh+Rajasthan"
            target="_blank"
            rel="noreferrer"
            className="border border-[#351319] px-9 py-4 text-xs font-bold tracking-widest"
          >
            LOCATION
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

        <p className="mt-8 text-xs text-white/50">
          STAY · DINE · CELEBRATE
        </p>

        <div className="mx-auto my-8 h-px max-w-xs bg-[#d7b777]/30" />

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Kumkum Hotel. All Rights Reserved.
        </p>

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
