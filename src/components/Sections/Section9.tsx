import { GoArrowUpRight } from "react-icons/go";
import { HiOutlineCalendar, HiOutlineMail, HiOutlineUserGroup } from "react-icons/hi";
import { LuLifeBuoy, LuStar } from "react-icons/lu";

const stats = [
    {
        value: "500K+",
        label: "Interactions mensuelles",
        icon: GoArrowUpRight,
    },
    {
        value: "50+",
        label: "Marques partenaires",
        icon: HiOutlineUserGroup,
    },
    {
        value: "98%",
        label: "Taux de satisfaction",
        icon: LuStar,
    },
    {
        value: "24/7",
        label: "Support technique",
        icon: LuLifeBuoy,
    },
];

const actions = [
    {
        text: "Planifier une démo gratuite",
        icon: HiOutlineCalendar,
        className: "bg-white text-[#DC2626] hover:bg-slate-100",
    },
    {
        text: "Nous contacter",
        icon: HiOutlineMail,
        className: "border border-white/40 bg-white/8 text-white hover:bg-white/15",
    },
];

const Section9 = () => {
    return (
        <section>
            <div className="bg-[#F8FAFC] py-14">
                <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 text-center md:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <article key={stat.label}>
                                <div className="mb-3 flex justify-center text-magic-green-1">
                                    <Icon size={28} />
                                </div>
                                <p className="text-3xl font-bold leading-none text-[#0F172A] md:text-5xl">{stat.value}</p>
                                <p className="mt-2 text-xs text-[#64748B] md:text-sm">{stat.label}</p>
                            </article>
                        );
                    })}
                </div>
            </div>

            <div className="bg-linear-to-r from-[#EF2228] to-[#C8102E] py-16 text-white md:py-20">
                <div className="mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl font-extrabold md:text-4xl">Prêt à transformer votre marketing ?</h2>
                    <p className="mt-4 text-base text-white/90 md:text-lg">Rejoignez les marques qui engagent leurs fans avec YouCanWin</p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        {actions.map((action) => {
                            const Icon = action.icon;

                            return (
                                <a
                                    key={action.text}
                                    href="#"
                                    className={`inline-flex min-w-64 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold transition ${action.className}`}
                                >
                                    <Icon size={21} />
                                    {action.text}
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Section9;