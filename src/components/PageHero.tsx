type Props = { eyebrow: string; title: string; description: string };

export default function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="hero-grid border-b border-green-100">
      <div className="container py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="eyebrow mb-4">{eyebrow}</div>
          <h1 className="text-4xl font-black tracking-tight text-green-950 md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{description}</p>
        </div>
      </div>
    </section>
  );
}
