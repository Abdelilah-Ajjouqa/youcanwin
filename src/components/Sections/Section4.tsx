import { FaRegHeart } from "react-icons/fa";
import { IoFlashOutline } from "react-icons/io5";

const Section4 = () => {
    return (
        <>
            <section className="py-20 bg-magic-green text-center text-white">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Title & description */}
                    <h2 className="text-3xl font-bold mb-4">Transformez vos ventes en expérience mémorable</h2>
                    <p className="opacity-90 max-w-2xl mx-auto mb-12">YouCanWin offre à vos clients plus qu'un produit : une
                        expérience interactive complète autour du football</p>

                    {/* icons & carts */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <IoFlashOutline size={26} />
                            </div>
                            <h3 className="font-bold mb-2">Engagement immédiat</h3>
                            <p className="text-[16px] text-[#F0FDF4]">Chaque produit devient une opportunité de jeu</p>
                        </div>
                        <div
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <FaRegHeart size={26} />
                            </div>
                            <h3 className="font-bold mb-2">Fidélisation naturelle</h3>
                            <p className="text-[16px] text-[#F0FDF4]">Les clients reviennent pour compléter leur collection</p>
                        </div>
                        <div
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <IoFlashOutline size={26} />
                            </div>
                            <h3 className="font-bold mb-2">Viralité organique</h3>
                            <p className="text-[16px] text-[#F0FDF4]">Les fans partagent et échangent entre eux</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section4;