import { CiCloudOn } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoAlbumsOutline } from "react-icons/io5";
import { LuEarth } from "react-icons/lu";
import { MdOutlineQrCode2 } from "react-icons/md";

const metrics = [
    {
        title: "Utilisateurs",
        description: "De 1k à Illimité",
        icon: HiOutlineUserGroup,
        wrapperClassName: "w-1/2 md:w-auto mb-6 md:mb-0",
    },
    {
        title: "QR Codes",
        description: "Volume adapté",
        icon: MdOutlineQrCode2,
        wrapperClassName: "w-1/2 md:w-auto mb-6 md:mb-0",
    },
    {
        title: "Couverture",
        description: "Local à mondial",
        icon: LuEarth,
        wrapperClassName: "w-1/2 md:w-auto mb-6 md:mb-0",
    },
    {
        title: "Albums",
        description: "Standard ou custom",
        icon: IoAlbumsOutline,
        wrapperClassName: "w-1/2 md:w-auto",
    },
    {
        title: "Infrastructure",
        description: "Cloud ou On-Premise",
        icon: CiCloudOn,
        wrapperClassName: "w-1/2 md:w-auto",
    },
];

const Section6 = () => {
    return (
        <>
            <section className="border-y border-gray-100 bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between text-center">
                    {metrics.map((metric) => {
                        const Icon = metric.icon;

                        return (
                            <div key={metric.title} className={metric.wrapperClassName}>
                                <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                    <Icon size={25} />
                                </div>
                                <div className="font-bold">{metric.title}</div>
                                <div className="text-xs text-gray-500">{metric.description}</div>
                            </div>
                        );
                    })}

                </div>
            </section>
        </>
    )
}

export default Section6;