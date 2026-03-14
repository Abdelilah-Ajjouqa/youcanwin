import { BsCloudDownload } from "react-icons/bs";
import { GiSettingsKnobs } from "react-icons/gi";
import { GrMultiple } from "react-icons/gr";
import { HiOutlineGift, HiOutlineUserGroup } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import { MdOutlineQrCode2 } from "react-icons/md";
import { SiSimpleanalytics } from "react-icons/si";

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

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <MdOutlineQrCode2 size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Générateur QR Codes</h3>
                            <p className="text-xs text-gray-500">Créez et téléchargez vos QR codes uniques en masse</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <HiOutlineUserGroup size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">CRM Participants</h3>
                            <p className="text-xs text-gray-500">Collectez et gérez vos participants avec segmentation avancée
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <GiSettingsKnobs size={25} />
                                </div>
                            <h3 className="font-bold text-sm mb-2">Configuration jeux</h3>
                            <p className="text-xs text-gray-500">Paramétrez entièrement vos jeux : règles, lots, durée, visuels
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <SiSimpleanalytics size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Analytics temps réel</h3>
                            <p className="text-xs text-gray-500">Suivez vos KPIs : scans, conversions, engagement, ROI</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <HiOutlineGift size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Gestion des lots</h3>
                            <p className="text-xs text-gray-500">Définissez vos récompenses et gérez les tirages au sort</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <IoNotificationsOutline size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Notifications</h3>
                            <p className="text-xs text-gray-500">Envoyez des push, emails et SMS à vos participants</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <BsCloudDownload size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Export données</h3>
                            <p className="text-xs text-gray-500">Téléchargez vos données en CSV, Excel ou via API</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl hover:shadow-md transition border border-gray-100">
                            <div className="text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <GrMultiple size={25} />
                            </div>
                            <h3 className="font-bold text-sm mb-2">Multi-campagnes</h3>
                            <p className="text-xs text-gray-500">Gérez plusieurs campagnes simultanément</p>
                        </div>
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