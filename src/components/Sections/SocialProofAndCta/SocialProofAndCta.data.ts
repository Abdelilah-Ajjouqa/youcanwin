import { GoArrowUpRight } from "react-icons/go";
import { HiOutlineCalendar, HiOutlineMail, HiOutlineUserGroup } from "react-icons/hi";
import { LuLifeBuoy, LuStar } from "react-icons/lu";

export const stats = [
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

export const actions = [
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
