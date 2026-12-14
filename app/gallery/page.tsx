
const PHONE = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const photos = [
  {
    title: "Luxury Rooms",
    category: "ACCOMMODATION",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
  },
  {
    title: "Elegant Dining",
    category: "RESTAURANT",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000",
  },
  {
    title: "Grand Celebrations",
    category: "BANQUET",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1000",
  },
  {
    title: "Beautiful Garden",
    category: "OUTDOORS",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000",
  },
  {
    title: "Dining Moments",
    category: "FOOD",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
  },
  {
    title: "Special Occasions",
    category: "EVENTS",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1000",
  },
  {
    title: "Relaxing Interiors",
    category: "HOSPITALITY",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
  },
  {
    title: "Memorable Dining",
    category: "RESTAURANT",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
  },
];

export default function GalleryPage() {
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
        className="relative flex min-h-[480px] items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-[#210b10]/70" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="text-xs tracking-[6px] text-[#e5c487]">
            EXPLORE KUMKUM HOTEL
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            Our Gallery
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/80">
            A glimpse of comfort, hospitality, dining
            and celebrations at Kumkum Hotel.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-20 text-center">
        <p className="text-xs tracking-[5px] text-[#a17b42]">
          MOMENTS AND MEMORIES
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Discover Kumkum
        </h2>

        <div className="mx-auto my-8 h-px w-24 bg-[#c6a56c]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-[#76665a]">
          Explore our collection of photographs showcasing
          the different experiences and spaces associated
          with Kumkum Hotel, Kishangarh.
        </p>
      </section>

      {/* PHOTO GRID */}
      <section className="bg-[#efe6d8] px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs tracking-[5px] text-[#a17b42]">
              VISUAL JOURNEY
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Moments at Kumkum
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {photos.map((photo, index) => (
              <article
                key={photo.title}
                className="group relative overflow-hidden bg-[#351319] shadow-md"
              >
                <div className="overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#210b10]/90 via-transparent to-transparent p-7">
                  <p className="text-[10px] tracking-[4px] text-[#e5c487]">
                    {photo.category}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl text-white">
                    {photo.title}
                  </h3>

                  <span className="mt-3 text-xs text-[#e5c487]">
                    KUMKUM HOTEL · {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#351319] px-6 py-24 text-center text-[#f1dfbd]">
        <p className="text-xs tracking-[5px] text-[#d7b777]">
          COME EXPERIENCE IT YOURSELF
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Your Story Begins Here
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
          Contact us to enquire about rooms, dining
          and special celebrations.
        </p>

        <a
          href={whatsapp("Hello Kumkum Hotel, I would like to know more about your hotel.")}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block bg-[#d7b777] px-10 py-5 text-xs font-bold tracking-widest text-[#351319]"
        >
          CONTACT US
        </a>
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
        href={whatsapp("Hello Kumkum Hotel, I would like more information.")}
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
