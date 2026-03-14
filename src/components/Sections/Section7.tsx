import { GoArrowUpRight } from "react-icons/go";
import { HiCheck } from "react-icons/hi";
import { IoFlashOutline } from "react-icons/io5";
import { LuGlobe } from "react-icons/lu";

const plans = [
    {
        name: "Starter",
        subtitle: "Campagne locale",
        description: "Idéal pour tester sur un marché",
        icon: IoFlashOutline,
        iconWrapperClassName: "mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-magic-green-1",
        articleClassName: "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(2,6,23,0.08)]",
        checkClassName: "text-magic-green-1",
        buttonClassName: "mt-6 w-full rounded-xl border border-[#CBD5E1] py-2.5 text-base font-semibold text-[#334155] transition hover:border-magic-green-1 hover:text-magic-green-1",
        buttonText: "Demander un devis",
        features: [
            "Jusqu'à 1 000 utilisateurs",
            "Jusqu'à 10K QR codes",
            "1 pays / région",
            "Album standard (équipe nationale)",
            "Hébergement Cloud sécurisé",
            "Backoffice simplifié",
            "Support par email",
            "1 marque",
        ],
    },
    {
        name: "Scale",
        subtitle: "Expansion nationale",
        description: "Pour des campagnes d'envergure",
        icon: GoArrowUpRight,
        iconWrapperClassName: "mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]",
        articleClassName: "relative z-10 rounded-2xl border border-[#F8C4C4] bg-white p-6 shadow-[0_14px_28px_rgba(15,23,42,0.12)] lg:scale-[1.02]",
        checkClassName: "text-[#EF4444]",
        buttonClassName: "mt-6 w-full rounded-xl bg-[#EF2228] py-2.5 text-base font-semibold text-white transition hover:bg-[#DC2626]",
        buttonText: "Planifier une démo",
        badgeText: "Populaire",
        features: [
            "Jusqu'à 50 000 utilisateurs",
            "QR codes illimités",
            "Multi-pays (jusqu'à 5)",
            "Album complet (toutes les équipes)",
            "Cloud ou On-Premise",
            "Backoffice avancé avec analytics",
            "Support prioritaire 24/7",
            "Jusqu'à 3 marques",
            "API REST disponible",
        ],
    },
    {
        name: "Enterprise",
        subtitle: "Solution globale",
        description: "Pour les groupes internationaux",
        icon: LuGlobe,
        iconWrapperClassName: "mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-magic-green-1",
        articleClassName: "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(2,6,23,0.08)]",
        checkClassName: "text-magic-green-1",
        buttonClassName: "mt-6 w-full rounded-xl border border-[#CBD5E1] py-2.5 text-base font-semibold text-[#334155] transition hover:border-magic-green-1 hover:text-magic-green-1",
        buttonText: "Contactez-nous",
        features: [
            "Utilisateurs illimités",
            "QR codes illimités",
            "Déploiement mondial",
            "Albums personnalisés par région",
            "Infrastructure dédiée (On-Premise)",
            "Multi-marques illimité",
            "Développements sur-mesure",
            "Account manager dédié",
            "SLA garanti 99.9%",
            "Formation et onboarding complet",
        ],
    },
];

const Section7 = () => {
    return (
        <section className="bg-[#F8FAFC] py-16">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 text-center">
                    <h2 className="mb-3 text-2xl font-bold text-[#0F172A] md:text-4xl">Des formules adaptées à votre échelle</h2>
                    <p className="mx-auto max-w-2xl text-base text-custom-color">Choisissez la solution qui correspond à vos besoins et votre ambition</p>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
                    {plans.map((plan) => {
                        const Icon = plan.icon;

                        return (
                            <article key={plan.name} className={plan.articleClassName}>
                                {plan.badgeText && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#DC2626] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                                        {plan.badgeText}
                                    </span>
                                )}

                                <div className={plan.iconWrapperClassName}>
                                    <Icon size={20} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#0F172A]">{plan.name}</h3>
                                <p className="mt-1 text-base font-medium text-magic-green-1">{plan.subtitle}</p>
                                <p className="mt-3 text-xl text-[#334155]">{plan.description}</p>

                                <div className="my-5 border-y border-[#E2E8F0] py-2.5 text-sm text-[#64748B]">Tarification sur mesure selon vos volumes</div>

                                <ul className="space-y-2.5 text-base text-[#334155]">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2.5"><HiCheck className={plan.checkClassName} size={16} />{feature}</li>
                                    ))}
                                </ul>

                                <button className={plan.buttonClassName}>
                                    {plan.buttonText}
                                </button>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}

export default Section7;