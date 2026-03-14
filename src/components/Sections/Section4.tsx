import { FaRegHeart } from "react-icons/fa";
import { IoFlashOutline } from "react-icons/io5";

const valueCards = [
    {
        title: "Engagement immédiat",
        description: "Chaque produit devient une opportunité de jeu",
        icon: IoFlashOutline,
    },
    {
        title: "Fidélisation naturelle",
        description: "Les clients reviennent pour compléter leur collection",
        icon: FaRegHeart,
    },
    {
        title: "Viralité organique",
        description: "Les fans partagent et échangent entre eux",
        icon: IoFlashOutline,
    },
];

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
                        {valueCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div key={card.title}
                                    className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                                        <Icon size={26} />
                                    </div>
                                    <h3 className="font-bold mb-2">{card.title}</h3>
                                    <p className="text-[16px] text-[#F0FDF4]">{card.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section4;