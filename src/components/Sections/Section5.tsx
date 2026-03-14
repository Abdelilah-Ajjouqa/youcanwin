import { BsCloudDownload } from "react-icons/bs";
import { GiSettingsKnobs } from "react-icons/gi";
import { HiOutlineGift, HiOutlineUserGroup } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { IoAlbumsOutline, IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import { MdOutlineQrCode2 } from "react-icons/md";
import { SiSimpleanalytics } from "react-icons/si";

const backofficeFeatures = [
    {
        title: "Générateur QR Codes",
        description: "Créez et téléchargez vos QR codes uniques en masse",
        icon: MdOutlineQrCode2,
    },
    {
        title: "CRM Participants",
        description: "Collectez et gérez vos participants avec segmentation avancée",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Configuration jeux",
        description: "Paramétrez entièrement vos jeux : règles, lots, durée, visuels",
        icon: GiSettingsKnobs,
    },
    {
        title: "Analytics temps réel",
        description: "Suivez vos KPIs : scans, conversions, engagement, ROI",
        icon: SiSimpleanalytics,
    },
    {
        title: "Gestion des lots",
        description: "Définissez vos récompenses et gérez les tirages au sort",
        icon: HiOutlineGift,
    },
    {
        title: "Notifications",
        description: "Envoyez des push, emails et SMS à vos participants",
        icon: IoNotificationsOutline,
    },
    {
        title: "Export données",
        description: "Téléchargez vos données en CSV, Excel ou via API",
        icon: BsCloudDownload,
    },
    {
        title: "Multi-campagnes",
        description: "Gérez plusieurs campagnes simultanément",
        icon: IoAlbumsOutline,
    },
];

const Section5 = () => {
    return (
        <>
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    {/* title */}
                    <div className="text-center mb-16">
                        {/* green title */}
                        <div className="flex items-center justify-center gap-2 w-53.5 mx-auto px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm mb-4">
                            <IoSettingsOutline /> Backoffice tout-en-un
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Gérez tout depuis une interface unique</h2>
                        <p className="text-custom-color">Notre backoffice intuitif vous permet de créer, configurer et piloter vos
                            campagnes en toute autonomie</p>
                    </div>

                    {/* icons &  carts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {backofficeFeatures.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div key={feature.title} className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                                    <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                        <Icon size={25} />
                                    </div>
                                    <h3 className="font-bold text-sm mb-2">{feature.title}</h3>
                                    <p className="text-xs text-gray-500">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* button */}
                    <div>
                        <a href="#"
                            className="bg-magic-green-1 flex gap-2 items-center justify-center w-87.5 mx-auto text-white py-3 rounded-lg hover:bg-magic-green-2">
                            Demander un accès au backoffice <IoIosArrowForward size={20} />
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section5;