
type HotelCard = {
  title: string;
  description: string;
  image: string;
};

type HotelPageProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  cards: HotelCard[];
};

const phone = "919950621022";

const whatsapp = (message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export default function HotelPage({
  eyebrow,
  title,
  subtitle,
  image,
  cards,
}: HotelPageProps) {
  return (
    <main className="min-h-screen bg-[#f9f5ed] text-[#321b1b]">

      <header className="bg-[#351319] px-6 py-6 text-[#ead5a5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <a href="/" className="font-serif text-3xl tracking-[5px]">
            KUMKUM
            <span className="mt-1 block text-center text-[9px] tracking-[5px]">
              HOTEL & HOSPITALITY
            </span>
          </a>

          <nav className="flex flex-wrap gap-5 text-sm">
            <a href="/">Home</a>
            <a href="/rooms">Rooms</a>
            <a href="/restaurant">Restaurant</a>
            <a href="/banquet">Banquet</a>
            <a href="/gallery">Gallery</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>

      <section
        className="relative flex min-h-[430px] items-center justify-center bg-cover bg-center px-6 py-24 text-center text-white"
        style={{ backgroundImage: `url("${image}")` }}
      >
        <div className="absolute inset-0 bg-[#210b10]/70" />

        <div className="relative z-10 max-w-4xl">
          <p className="text-xs tracking-[6px] text-[#e9ca8d]">
            {eyebrow}
          </p>

          <h1 className="mt-7 font-serif text-5xl md:text-7xl">
            {title}
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/85">
            {subtitle}
          </p>

          <a
            href={whatsapp(`Hello Kumkum Hotel, I want to enquire about ${title}.`)}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block bg-[#d7b777] px-9 py-4 text-xs font-bold tracking-widest text-[#351319]"
          >
            ENQUIRE ON WHATSAPP
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[5px] text-[#a17b42]">
            DISCOVER KUMKUM HOTEL
          </p>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            Explore Our Experiences
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={card.image}
                alt={card.title}
                className="h-72 w-full object-cover"
              />

              <div className="p-7">
                <h3 className="font-serif text-2xl">
                  {card.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#827165]">
                  {card.description}
                </p>

                <a
                  href={whatsapp(`Hello Kumkum Hotel, please share details about ${card.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block border-b border-[#b18b51] pb-2 text-xs font-bold tracking-widest text-[#7d2831]"
                >
                  SEND ENQUIRY →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#351319] px-6 py-20 text-center text-[#f1dfbd]">
        <h2 className="font-serif text-4xl">
          We Look Forward to Welcoming You
        </h2>

        <p className="mt-6">+91 99506 21022</p>

        <a
          href={whatsapp("Hello Kumkum Hotel, I would like more information.")}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block bg-[#d7b777] px-9 py-4 text-xs font-bold text-[#351319]"
        >
          CHAT ON WHATSAPP
        </a>
      </section>

      <footer className="bg-[#210b10] px-6 py-12 text-center text-[#e9d5ac]">
        <h2 className="font-serif text-3xl tracking-[7px]">KUMKUM</h2>
        <p className="mt-4 text-xs text-white/50">
          © {new Date().getFullYear()} Kumkum Hotel, Kishangarh.
          All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
