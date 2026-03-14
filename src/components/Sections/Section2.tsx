import { FaRegCheckCircle } from "react-icons/fa"
import { HiOutlineCalendar, HiOutlineDeviceMobile, HiOutlineGift } from "react-icons/hi"
import { IoIosStats } from "react-icons/io"
import { TbLayersSubtract } from "react-icons/tb"

const Section2 = () => {
    return (
        <>
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* image side */}
                        <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[90%]">
                            <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Football" className="w-full h-full object-cover" />
                        </div>

                        {/* text side */}
                        <div className="space-y-8">

                            <div
                                className="w-44.25 flex gap-2 items-center justify-center bg-[#DCFCE7] py-2 rounded-full text-sm text-magic-green-2">
                                <FaRegCheckCircle />
                                Solution complète
                            </div>

                            {/* title */}
                            <h2 className="text-[36px] md:text-4xl font-bold text-gray-900">Le terrain de jeu digital de votre marque
                            </h2>

                            {/* description */}
                            <p className="text-gray-600 text-[18px]">YouCanWin transforme vos produits en expériences interactives. Chaque
                                achat devient une opportunité d'engagement avec vos consommateurs.</p>

                            {/* icons & infos */}
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <div
                                        className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center  shrink-0">
                                        <HiOutlineDeviceMobile className="text-magic-green-1" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Activation instantanée</h4>
                                        <p className="text-sm text-gray-500">QR codes uniques sur chaque produit</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <div
                                        className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center  shrink-0">
                                        <TbLayersSubtract className="text-magic-green-1" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Collection digitale</h4>
                                        <p className="text-sm text-gray-500">Cartes de joueurs, raretés, échanges</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <div
                                        className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center  shrink-0">
                                        <HiOutlineGift className="text-magic-green-1" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Récompenses exclusives</h4>
                                        <p className="text-sm text-gray-500">Tirages au sort, lots partenaires, expériences VIP
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex gap-4 items-start">
                                    <div
                                        className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center  shrink-0">
                                        <IoIosStats className="text-magic-green-1" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Analytics avancés</h4>
                                        <p className="text-sm text-gray-500">Dashboard temps réel, insights consommateurs</p>
                                    </div>
                                </div>
                            </div>

                            {/* button */}
                            <a href="#"
                                className="flex gap-2 items-center justify-center w-56 bg-[#DC2626] text-white py-3 rounded-lg hover:shadow-lg hover:bg-[#a51f1ff1]">
                                Planifier une démo <HiOutlineCalendar size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section2;