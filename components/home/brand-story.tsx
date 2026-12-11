import { homeData } from "@/data/home";

export function BrandStory() {
  const { brandStory } = homeData;

  return (
    <section
      id="histoire"
      aria-labelledby="brand-story-title"
      className="bg-stone-50 px-4 py-24 text-stone-900 md:px-10 md:py-36 lg:px-16"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
          {brandStory.eyebrow}
        </p>
        <h2
          id="brand-story-title"
          className="mx-auto mt-8 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-7xl"
        >
          {brandStory.title}
        </h2>
        <div className="mx-auto mt-12 grid max-w-3xl gap-8 text-left text-sm leading-7 text-stone-600 md:grid-cols-2 md:text-base">
          {brandStory.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
