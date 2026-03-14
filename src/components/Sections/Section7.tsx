import { GoArrowUpRight } from "react-icons/go";
import { HiCheck } from "react-icons/hi";
import { IoFlashOutline } from "react-icons/io5";
import { LuGlobe } from "react-icons/lu";

const Section7 = () => {
    return (
        <section className="bg-[#F8FAFC] py-16">
            <div className="mx-auto max-w-6xl px-4">
                <div className="mb-10 text-center">
                    <h2 className="mb-3 text-2xl font-bold text-[#0F172A] md:text-4xl">Des formules adaptées à votre échelle</h2>
                    <p className="mx-auto max-w-2xl text-base text-custom-color">Choisissez la solution qui correspond à vos besoins et votre ambition</p>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
                    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(2,6,23,0.08)]">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-magic-green-1">
                            <IoFlashOutline size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0F172A]">Starter</h3>
                        <p className="mt-1 text-base font-medium text-magic-green-1">Campagne locale</p>
                        <p className="mt-3 text-xl text-[#334155]">Idéal pour tester sur un marché</p>

                        <div className="my-5 border-y border-[#E2E8F0] py-2.5 text-sm text-[#64748B]">Tarification sur mesure selon vos volumes</div>

                        <ul className="space-y-2.5 text-base text-[#334155]">
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Jusqu'à 1 000 utilisateurs</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Jusqu'à 10K QR codes</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />1 pays / région</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Album standard (équipe nationale)</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Hébergement Cloud sécurisé</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Backoffice simplifié</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Support par email</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />1 marque</li>
                        </ul>

                        <button className="mt-6 w-full rounded-xl border border-[#CBD5E1] py-2.5 text-base font-semibold text-[#334155] transition hover:border-magic-green-1 hover:text-magic-green-1">
                            Demander un devis
                        </button>
                    </article>

                    <article className="relative z-10 rounded-2xl border border-[#F8C4C4] bg-white p-6 shadow-[0_14px_28px_rgba(15,23,42,0.12)] lg:scale-[1.02]">
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#DC2626] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                            Populaire
                        </span>

                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                            <GoArrowUpRight size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0F172A]">Scale</h3>
                        <p className="mt-1 text-base font-medium text-magic-green-1">Expansion nationale</p>
                        <p className="mt-3 text-xl text-[#334155]">Pour des campagnes d'envergure</p>

                        <div className="my-5 border-y border-[#E2E8F0] py-2.5 text-sm text-[#64748B]">Tarification sur mesure selon vos volumes</div>

                        <ul className="space-y-2.5 text-base text-[#334155]">
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Jusqu'à 50 000 utilisateurs</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />QR codes illimités</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Multi-pays (jusqu'à 5)</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Album complet (toutes les équipes)</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Cloud ou On-Premise</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Backoffice avancé avec analytics</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Support prioritaire 24/7</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />Jusqu'à 3 marques</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-[#EF4444]" size={16} />API REST disponible</li>
                        </ul>

                        <button className="mt-6 w-full rounded-xl bg-[#EF2228] py-2.5 text-base font-semibold text-white transition hover:bg-[#DC2626]">
                            Planifier une démo
                        </button>
                    </article>

                    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(2,6,23,0.08)]">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-magic-green-1">
                            <LuGlobe size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0F172A]">Enterprise</h3>
                        <p className="mt-1 text-base font-medium text-magic-green-1">Solution globale</p>
                        <p className="mt-3 text-xl text-[#334155]">Pour les groupes internationaux</p>

                        <div className="my-5 border-y border-[#E2E8F0] py-2.5 text-sm text-[#64748B]">Tarification sur mesure selon vos volumes</div>

                        <ul className="space-y-2.5 text-base text-[#334155]">
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Utilisateurs illimités</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />QR codes illimités</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Déploiement mondial</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Albums personnalisés par région</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Infrastructure dédiée (On-Premise)</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Multi-marques illimité</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Développements sur-mesure</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Account manager dédié</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />SLA garanti 99.9%</li>
                            <li className="flex items-center gap-2.5"><HiCheck className="text-magic-green-1" size={16} />Formation et onboarding complet</li>
                        </ul>

                        <button className="mt-6 w-full rounded-xl border border-[#CBD5E1] py-2.5 text-base font-semibold text-[#334155] transition hover:border-magic-green-1 hover:text-magic-green-1">
                            Contactez-nous
                        </button>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Section7;