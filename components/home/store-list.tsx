import { homeData } from "@/data/home";

export function StoreList() {
  const { boutiques } = homeData;

  return (
    <section
      id="boutiques"
      aria-labelledby="stores-title"
      className="bg-stone-100 px-4 py-20 text-stone-900 md:px-10 md:py-28 lg:px-16"
    >
      <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            {boutiques.eyebrow}
          </p>
          <h2
            id="stores-title"
            className="mt-5 max-w-lg font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            {boutiques.title}
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-stone-600 md:text-base">
            {boutiques.description}
          </p>
        </div>

        <div className="border-t border-stone-300">
          {boutiques.locations.map((location, index) => (
            <article
              key={location.name}
              className="grid gap-5 border-b border-stone-300 py-7 md:grid-cols-[4rem_1fr_1fr] md:items-start md:gap-8 md:py-9"
            >
              <p className="text-xs font-semibold tabular-nums tracking-[0.18em] text-stone-500">
                0{index + 1}
              </p>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                  {location.city}
                </p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                  {location.name}
                </h3>
              </div>
              <div className="text-sm leading-6 text-stone-600">
                <p>{location.address}</p>
                <p className="mt-2 text-stone-500">{location.hours}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
