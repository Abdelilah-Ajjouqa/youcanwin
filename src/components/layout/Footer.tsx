import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import { Logo } from "../UI/Logo";

const socialLinks = [
    { label: "Facebook", icon: FaFacebookF, href: "#" },
    { label: "X", icon: FaXTwitter, href: "#" },
    { label: "Instagram", icon: FaInstagram, href: "#" },
    { label: "LinkedIn", icon: FaLinkedinIn, href: "#" },
];

const quickLinks = ["Nos offres", "Nos jeux", "Album 2025", "À propos"];
const legalLinks = ["games@agency.africa", "Mentions légales", "Protection des données (CNDP)", "Conditions d'utilisation"];

const Footer = () => {
    return (
        <footer id="about" className="scroll-mt-24 border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="mx-auto max-w-6xl px-4 py-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                    <div>
                        <div className="mb-4 flex items-center gap-2.5 ">
                            <Logo />
                            <span className="text-lg font-semibold text-[#DC2626]">
                                You
                                <span className="text-black">
                                    can
                                </span>
                                <span className="text-magic-green-2">
                                    win
                                </span>
                            </span>
                        </div>

                        <p className="max-w-md text-base leading-relaxed text-[#64748B]">
                            Plateforme de jeux digitaux pour engager vos communautés autour du football. Un service d'Agency.Africa.
                        </p>

                        <div className="mt-5 flex items-center gap-2.5">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#E2E8F0] text-custom-color transition hover:bg-[#CBD5E1]"
                                    >
                                        <Icon size={15} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-3 text-lg font-bold text-[#0F172A]">Liens rapides</h3>
                        <ul className="space-y-2.5 text-custom-color">
                            {quickLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="transition hover:text-magic-green-2">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-3 text-lg font-bold text-[#0F172A]">Contact & Légal</h3>
                        <ul className="space-y-2.5 text-custom-color">
                            {legalLinks.map((item) => (
                                <li key={item}>
                                    <a href="#" className="transition hover:text-magic-green-2">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="my-8 h-px bg-[#E2E8F0]" />

                <div className="flex flex-col items-start justify-between gap-4 text-sm text-[#64748B] md:flex-row md:items-center">
                    <p>© 2025 Youcanwin. Tous droits réservés.</p>
                    <p>Un service de <span className="font-semibold text-magic-green-2">Agency.Africa</span> - games.agency.africa</p>
                </div>

                <div className="mt-8 flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-[#86EFAC] bg-[#F0FDF4] px-4 py-2 text-sm font-medium text-magic-green-2">
                        <HiOutlineShieldCheck size={16} /> Site conforme CNDP Maroc
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;