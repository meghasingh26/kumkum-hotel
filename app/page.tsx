
"use client";

import { useState } from "react";

const PHONE = "919950621022";

function whatsapp(message: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

const services = [
  {
    name: "Luxury Rooms",
    subtitle: "Comfort for every stay",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    message: "I would like to enquire about rooms and availability.",
  },
  {
    name: "Restaurant",
    subtitle: "A delightful dining experience",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
    message: "I would like to enquire about restaurant facilities.",
  },
  {
    name: "Banquet Hall",
    subtitle: "Celebrate your special moments",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
    message: "I would like to enquire about banquet bookings.",
  },
  {
    name: "Beautiful Garden",
    subtitle: "Open spaces for celebrations",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900",
    message: "I would like to enquire about garden bookings.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#faf6ed] text-[#35171b]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#c5a15d]/30 bg-[#40151e] text-[#f3d99f]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a href="#" className="font-serif text-3xl font-bold tracking-[5px]">
            KUMKUM
            <span className="block text-center text-[9px] tracking-[5px]">
              HOTEL & HOSPITALITY
            </span>
          </a>

          <button
            className="text-3xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <nav className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 bg-[#40151e] p-6 md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0`}>
            {["Home", "About", "Rooms", "Restaurant", "Banquet", "Gallery", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm transition hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href={whatsapp("Hello Kumkum Hotel, I want to enquire about booking.")}
              target="_blank"
              rel="noreferrer"
              className="bg-[#d5b16b] px-5 py-3 text-center text-xs font-bold text-[#40151e]"
            >
              BOOK NOW
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[650px] items-center justify-center bg-cover bg-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000')",
        }}
      >
        <div className="absolute inset-0 bg-[#260b10]/70" />

        <div className="relative z-10 max-w-4xl px-6 py-24 text-white">
          <p className="mb-6 text-xs tracking-[7px] text-[#e7c681]">
            WELCOME TO KUMKUM HOTEL
          </p>

          <h1 className="font-serif text-5xl font-bold leading-tight md:text-7xl">
            Where Comfort Meets
            <span className="block text-[#e7c681]">
              Royal Hospitality
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Experience warm hospitality, comfortable stays,
            delightful dining and unforgettable celebrations
            in Kishangarh, Rajasthan.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={whatsapp("Hello Kumkum Hotel, I would like to make a booking enquiry.")}
              target="_blank"
              rel="noreferrer"
              className="bg-[#d5b16b] px-8 py-4 text-sm font-bold text-[#40151e] transition hover:bg-white"
            >
              ENQUIRE NOW
            </a>

            <a
              href="#about"
              className="border border-[#e7c681] px-8 py-4 text-sm text-white transition hover:bg-white hover:text-[#40151e]"
            >
              DISCOVER MORE
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="text-xs tracking-[6px] text-[#a27b3c]">
          OUR STORY
        </p>

        <h2 className="mt-5 font-serif text-4xl md:text-5xl">
          Welcome to Kumkum Hotel
        </h2>

        <div className="mx-auto my-7 h-1 w-20 bg-[#c7a15e]" />

        <p className="text-base leading-9 text-[#77665a]">
          Discover a welcoming destination in Kishangarh where
          comfort, hospitality and celebrations come together.
          Whether you are planning a relaxing stay, a delicious
          dining experience or a memorable celebration, Kumkum
          Hotel welcomes you.
        </p>
      </section>

      {/* SERVICES */}
      <section id="rooms" className="bg-[#f0e7d8] px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="text-xs tracking-[6px] text-[#a27b3c]">
              DISCOVER OUR FACILITIES
            </p>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Experience Kumkum
            </h2>

            <div className="mx-auto mt-6 h-1 w-20 bg-[#c7a15e]" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.name}
                className="group overflow-hidden bg-white shadow-lg transition hover:-translate-y-2"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6 text-center">
                  <h3 className="font-serif text-2xl">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#88766a]">
                    {service.subtitle}
                  </p>

                  <a
                    href={whatsapp(service.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-block border-b border-[#a27b3c] pb-1 text-xs font-bold tracking-wider text-[#7d2831]"
                  >
                    ENQUIRE NOW →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CELEBRATIONS */}
      <section id="banquet" className="relative overflow-hidden bg-[#40151e] px-6 py-24 text-center text-[#f3d99f]">
        <p className="text-xs tracking-[6px] text-[#d5b16b]">
          MAKE MEMORIES WITH US
        </p>

        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Every Celebration Deserves Something Special
        </h2>

        <p className="mx-auto mt-7 max-w-2xl leading-8 text-white/75">
          From weddings and family gatherings to parties and
          special occasions, make your memorable moments
          even more beautiful at Kumkum Hotel.
        </p>

        <a
          href={whatsapp("Hello Kumkum Hotel, I want to enquire about wedding and banquet arrangements.")}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block bg-[#d5b16b] px-9 py-4 text-sm font-bold text-[#40151e]"
        >
          PLAN YOUR CELEBRATION
        </a>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs tracking-[6px] text-[#a27b3c]">
            A GLIMPSE OF KUMKUM
          </p>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Our Gallery
          </h2>

          <div className="mx-auto my-7 h-1 w-20 bg-[#c7a15e]" />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {services.map((service) => (
              <img
                key={service.name}
                src={service.image}
                alt={service.name}
                className="h-56 w-full object-cover md:h-80"
              />
            ))}
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
              alt="Hotel interior"
              className="col-span-2 h-56 w-full object-cover md:col-span-1 md:h-80"
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f0e7d8] px-6 py-24 text-center">
        <p className="text-xs tracking-[6px] text-[#a27b3c]">
          GET IN TOUCH
        </p>

        <h2 className="mt-5 font-serif text-4xl md:text-5xl">
          We Would Love to Welcome You
        </h2>

        <p className="mt-7 text-[#77665a]">
          Kumkum Hotel, Kishangarh, Rajasthan
        </p>

        <p className="mt-3 text-lg font-semibold">
          +91 99506 21022
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+919950621022"
            className="bg-[#40151e] px-8 py-4 text-sm font-bold text-white"
          >
            CALL HOTEL
          </a>

          <a
            href={whatsapp("Hello Kumkum Hotel, I would like more information.")}
            target="_blank"
            rel="noreferrer"
            className="bg-[#20834c] px-8 py-4 text-sm font-bold text-white"
          >
            WHATSAPP US
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Kumkum+Hotel+Kishangarh+Rajasthan"
            target="_blank"
            rel="noreferrer"
            className="border border-[#40151e] px-8 py-4 text-sm font-bold"
          >
            FIND US
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#260d11] px-6 py-12 text-center text-[#f3d99f]">
        <h2 className="font-serif text-3xl tracking-[5px]">
          KUMKUM HOTEL
        </h2>

        <p className="mt-4 text-xs tracking-[3px] text-white/60">
          STAY • DINE • CELEBRATE
        </p>

        <div className="mx-auto my-7 h-px max-w-xs bg-[#d5b16b]/40" />

        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} Kumkum Hotel. All rights reserved.
        </p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp("Hello Kumkum Hotel, I want to enquire about your services.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#168b50] px-6 py-4 font-bold text-white shadow-xl transition hover:scale-105"
      >
        WhatsApp ↗
      </a>

    </main>
  );
}
