import { AiOutlineQrcode } from "react-icons/ai";
import { HiOutlineGift } from "react-icons/hi";
import { HiOutlinePuzzlePiece } from "react-icons/hi2";
import { MdOutlineShoppingCart } from "react-icons/md";
import { TbLayersSubtract } from "react-icons/tb";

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

                        <div className="flex flex-col items-center">
                            <div
                                className="w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-xl shadow-sm mb-6 relative">
                                <MdOutlineShoppingCart size={24} className="text-magic-green-1" />
                                <span
                                    className="absolute -top-3 -right-22 w-6 h-6 bg-magic-green text-white rounded-full text-xs flex items-center justify-center">1</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Achat produit</h3>
                            <p className="text-xs text-gray-500">Le client achète votre produit en magasin</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div
                                className="w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative">
                                <AiOutlineQrcode size={24} className="text-magic-green-1" />
                                <span
                                    className="absolute -top-3 -right-22 w-6 h-6 bg-magic-green text-white rounded-full text-xs flex items-center justify-center">2</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Scan QR Code</h3>
                            <p className="text-xs text-gray-500">Il scanne le code sur l'emballage</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div
                                className="w-16 h-16 bg-white border-2 border-green-100 rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative">
                                <TbLayersSubtract size={24} className="text-magic-green-1" />
                                <span
                                    className="absolute -top-3 -right-22 w-6 h-6 bg-magic-green text-white rounded-full text-xs flex items-center justify-center">3</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Déblocage carte</h3>
                            <p className="text-xs text-gray-500">Une carte digitale est débloquée</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div
                                className="w-16 h-16 bg-white border-2 border-[#FECACA] rounded-2xl flex items-center justify-center text-greenStart text-xl shadow-sm mb-6 relative">
                                <HiOutlinePuzzlePiece size={24} className="text-[#DC2626]"/>
                                <span
                                    className="absolute -top-3 -right-22 w-6 h-6 bg-[#DC2626] text-white rounded-full text-xs flex items-center justify-center">4</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Collection</h3>
                            <p className="text-xs text-gray-500">Il complète sa collection</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div
                                className="w-16 h-16 bg-white border-2 border-[#FECACA] rounded-2xl flex items-center justify-center text-redStart text-xl shadow-sm mb-6 relative group-hover:border-redStart transition-colors">
                                <HiOutlineGift size={24} className="text-[#DC2626]" />
                                <span
                                    className="absolute -top-3 -right-22 w-6 h-6 bg-[#DC2626] text-white rounded-full text-xs flex items-center justify-center">5</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Récompenses</h3>
                            <p className="text-xs text-gray-500">Participe aux tirages</p>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Section3;