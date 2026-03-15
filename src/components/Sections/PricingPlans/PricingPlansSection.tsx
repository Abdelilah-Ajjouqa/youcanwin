import { HiCheck } from "react-icons/hi";
import { plans } from "./PricingPlans.data";

const PricingPlansSection = () => {
    return (
        <section id="pricing-plans" className="scroll-mt-24 bg-[#F8FAFC] py-16">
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

export default PricingPlansSection;