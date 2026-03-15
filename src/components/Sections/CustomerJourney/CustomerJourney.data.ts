import { AiOutlineQrcode } from "react-icons/ai";
import { HiOutlineGift } from "react-icons/hi";
import { HiOutlinePuzzlePiece } from "react-icons/hi2";
import { IoAlbumsOutline } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";

export const data = [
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