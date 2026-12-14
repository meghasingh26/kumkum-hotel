
const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export default function RestaurantPage() {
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
        className="relative flex min-h-[550px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-[#210b10]/65" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="text-xs tracking-[6px] text-[#e5c487]">
            A TASTE OF HOSPITALITY
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            Dining at Kumkum
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/80">
            Discover a welcoming dining experience
            at Kumkum Hotel, Kishangarh.
          </p>

          <a
            href={whatsapp("Hello Kumkum Hotel, please share your restaurant menu and dining details.")}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block bg-[#d7b777] px-9 py-4 text-xs font-bold tracking-widest text-[#351319]"
          >
            ENQUIRE NOW
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 text-center">
        <p className="text-xs tracking-[5px] text-[#a17b42]">
          WELCOME TO OUR RESTAURANT
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          A Delightful Dining Experience
        </h2>

        <div className="mx-auto my-8 h-px w-24 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a]">
          Good food brings people together. At Kumkum Hotel,
          we aim to make every dining experience special
          with a welcoming atmosphere and warm hospitality.
          Contact us for menu and restaurant information.
        </p>
      </section>

      {/* DINING EXPERIENCE */}
      <section className="bg-[#efe6d8] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div className="overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
              alt="Elegant restaurant dining area"
              className="h-[430px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              FOOD • FAMILY • TOGETHERNESS
            </p>

            <h2 className="mt-6 font-serif text-4xl md:text-5xl">
              Where Every Meal Becomes a Memory
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#76665a]">
              Whether you are enjoying a meal with family,
              meeting friends or dining during your hotel
              stay, Kumkum Hotel welcomes you.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#76665a]">
              For menu details, availability and dining
              enquiries, connect directly with our team.
            </p>

            <a
              href={whatsapp("Hello Kumkum Hotel, I would like to know more about your restaurant.")}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-block bg-[#351319] px-9 py-4 text-xs font-bold tracking-widest text-white"
            >
              CONTACT RESTAURANT
            </a>
          </div>

        </div>
      </section>

      {/* FOOD GALLERY */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              A VISUAL FEAST
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Dining Moments
            </h2>

            <div className="mx-auto mt-7 h-px w-20 bg-[#c6a56c]" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
                alt="Food presentation"
                className="h-80 w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1543353071-873f17a7a088?w=900"
                alt="Indian dining"
                className="h-80 w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900"
                alt="Restaurant interior"
                className="h-80 w-full object-cover transition duration-700 hover:scale-110"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="bg-[#351319] px-6 py-28 text-center text-[#f1dfbd]">

        <p className="text-xs tracking-[5px] text-[#d7b777]">
          WE LOOK FORWARD TO SERVING YOU
        </p>

        <h2 className="mt-7 font-serif text-4xl md:text-6xl">
          Join Us for a Meal
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
          Get in touch with Kumkum Hotel for restaurant
          information, menu details and dining enquiries.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <a
            href={whatsapp("Hello Kumkum Hotel, please share your restaurant menu.")}
            target="_blank"
            rel="noreferrer"
            className="bg-[#d7b777] px-9 py-5 text-xs font-bold tracking-widest text-[#351319]"
          >
            WHATSAPP ENQUIRY
          </a>

          <a
            href="tel:+919950621022"
            className="border border-[#d7b777] px-9 py-5 text-xs font-bold tracking-widest"
          >
            CALL US
          </a>

        </div>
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

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsapp("Hello Kumkum Hotel, I have a restaurant enquiry.")}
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
