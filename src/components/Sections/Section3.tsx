import { AiOutlineQrcode } from "react-icons/ai";
import { HiOutlineGift } from "react-icons/hi";
import { HiOutlinePuzzlePiece } from "react-icons/hi2";
import { IoAlbumsOutline } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";

const data = [
    {
        id: 1,
        title: "Achat produit",
        description: "Le client achète votre produit en magasin",
        icon: MdOutlineShoppingCart,
        wrapperClassName: "w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-xl shadow-sm mb-6 relative",
        iconClassName: "text-magic-green-1",
        badgeClassName: "bg-magic-green",
    },
    {
        id: 2,
        title: "Scan QR Code",
        description: "Il scanne le code sur l'emballage",
        icon: AiOutlineQrcode,
        wrapperClassName: "w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative",
        iconClassName: "text-magic-green-1",
        badgeClassName: "bg-magic-green",
    },
    {
        id: 3,
        title: "Déblocage carte",
        description: "Une carte digitale est débloquée",
        icon: IoAlbumsOutline,
        wrapperClassName: "w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative",
        iconClassName: "text-magic-green-1",
        badgeClassName: "bg-magic-green",
    },
    {
        id: 4,
        title: "Collection",
        description: "Il complète sa collection",
        icon: HiOutlinePuzzlePiece,
        wrapperClassName: "w-16 h-16 bg-white border-2 border-[#FECACA] rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative",
        iconClassName: "text-[#DC2626]",
        badgeClassName: "bg-[#DC2626]",
    },
    {
        id: 5,
        title: "Récompenses",
        description: "Participe aux tirages",
        icon: HiOutlineGift,
        wrapperClassName: "w-16 h-16 bg-white border-2 border-[#FECACA] rounded-2xl flex items-center justify-center text-redStart text-xl shadow-sm mb-6 relative group-hover:border-redStart transition-colors",
        iconClassName: "text-[#DC2626]",
        badgeClassName: "bg-[#DC2626]",
    },
];

const Section3 = () => {
    return (
        <>
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    {/* title & description */}
                    <h2 className="text-3xl font-bold mb-4">Un parcours client simple et engageant</h2>
                    <p className="text-gray-500 mb-16">De l'achat du produit à la récompense, en 5 étapes</p>

                    {/* icons */}
                    <div className="relative grid grid-cols-2 md:grid-cols-5 gap-8">
                        {data.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.id} className="flex flex-col items-center">
                                    <div className={step.wrapperClassName}>
                                        <Icon size={24} className={step.iconClassName} />
                                        <span
                                            className={`absolute -top-3 -right-22 w-6 h-6 ${step.badgeClassName} text-white rounded-full text-xs flex items-center justify-center`}
                                        >
                                            {step.id}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-sm mb-1">{step.title}</h3>
                                    <p className="text-xs text-gray-500">{step.description}</p>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>
        </>
    )
}

export default Section3;