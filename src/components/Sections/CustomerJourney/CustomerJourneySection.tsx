import { data } from "./CustomerJourney.data";

const CustomerJourneySection = () => {
    return (
        <>
            <section id="customer-journey" className="py-24 bg-white">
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

export default CustomerJourneySection;