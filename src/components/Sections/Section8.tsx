const games = [
    {
        title: "Album Digital 2025",
        description: "Collection de cartes avec échanges et défis.",
        image: "/images/pic1jpg.jpg",
        badge: "STAR",
        badgeClassName: "bg-emerald-500",
        cta: true,
    },
    {
        title: "Quiz Football",
        description: "Questions sur l'actualité et l'histoire du foot.",
        image: "/images/pic2.png",
        badge: "BIENTÔT",
        badgeClassName: "bg-slate-500",
    },
    {
        title: "Tombola digitale",
        description: "Tirages au sort avec lots sponsorisés.",
        image: "/images/pic3.png",
    },
    {
        title: "Pronostics",
        description: "Prédictions de matchs et classements.",
        image: "/images/pic4png.png",
    },
];

const Section8 = () => {
    return (
        <section className="bg-[#edf0f4] py-16 md:py-20">
            <div className="mx-auto max-w-6xl px-4 md:px-5">
                <div className="mb-10 text-center md:mb-12">
                    <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Catalogue de jeux</h2>
                    <p className="text-base text-slate-500 md:text-lg">Des mécaniques éprouvées pour engager vos audiences</p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {games.map((game) => (
                        <article
                            key={game.title}
                            className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-transform duration-300 hover:-translate-y-1"
                        >
                            <div className="relative h-48">
                                <img src={game.image} alt={game.title} className="h-full w-full object-cover" />
                                {game.badge && (
                                    <span
                                        className={`absolute right-0 top-0 rounded-bl-lg px-3 py-1 text-xs font-extrabold tracking-wide text-white ${game.badgeClassName}`}
                                    >
                                        {game.badge}
                                    </span>
                                )}
                            </div>

                            <div className="space-y-2.5 px-5 py-5">
                                <h4 className="text-2xl font-bold leading-tight text-slate-900">{game.title}</h4>
                                <p className="text-base leading-relaxed text-slate-600">{game.description}</p>

                                {game.cta && (
                                    <a
                                        href="#"
                                        className="inline-flex items-center gap-2 pt-1 text-base font-semibold text-emerald-600 transition-colors hover:text-emerald-700"
                                    >
                                        Découvrir
                                        <span aria-hidden="true" className="text-xl leading-none">
                                            ›
                                        </span>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Section8;
