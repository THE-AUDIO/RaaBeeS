import { homeData } from "@/data/home";

export function TrustStrip() {
  return (
    <section
      aria-labelledby="trust-title"
      className="bg-stone-50 px-4 py-16 text-stone-900 md:px-10 md:py-20 lg:px-16"
    >
      <h2 id="trust-title" className="sr-only">
        Nos engagements
      </h2>
      <div className="grid border-l border-t border-stone-300 sm:grid-cols-2 lg:grid-cols-4">
        {homeData.trustItems.map((item, index) => (
          <article
            key={item.title}
            className="min-h-44 border-b border-r border-stone-300 p-5 md:p-6"
          >
            <p className="text-xs font-semibold tabular-nums tracking-[0.18em] text-stone-500">
              0{index + 1}
            </p>
            <h3 className="mt-12 font-serif text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
