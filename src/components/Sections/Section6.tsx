import { CiCloudOn } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoAlbumsOutline } from "react-icons/io5";
import { LuEarth } from "react-icons/lu";
import { MdOutlineQrCode2 } from "react-icons/md";

const Section6 = () => {
    return (
        <>
            <section className="border-y border-gray-100 bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between text-center">

                    <div className="w-1/2 md:w-auto mb-6 md:mb-0">
                        <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                            <HiOutlineUserGroup size={25} />
                        </div>
                        <div className="font-bold">Utilisateurs</div>
                        <div className="text-xs text-gray-500">De 1k à Illimité</div>
                    </div>

                    <div className="w-1/2 md:w-auto mb-6 md:mb-0">
                        <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                            <MdOutlineQrCode2 size={25} />
                        </div>
                        <div className="font-bold">QR Codes</div>
                        <div className="text-xs text-gray-500">Volume adapté</div>
                    </div>

                    <div className="w-1/2 md:w-auto mb-6 md:mb-0">
                        <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                            <LuEarth size={25} />
                        </div>
                        <div className="font-bold">Couverture</div>
                        <div className="text-xs text-gray-500">Local à mondial</div>
                    </div>

                    <div className="w-1/2 md:w-auto">
                        <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                            <IoAlbumsOutline size={25} />
                        </div>
                        <div className="font-bold">Albums</div>
                        <div className="text-xs text-gray-500">Standard ou custom</div>
                    </div>

                    <div className="w-1/2 md:w-auto">
                        <div className="mx-auto text-magic-green-1 mb-4 h-14 w-14 rounded-xl bg-[#F0FDF4] flex items-center justify-center shrink-0">
                            <CiCloudOn size={25} />
                        </div>
                        <div className="font-bold">Infrastructure</div>
                        <div className="text-xs text-gray-500">Cloud ou On-Premise</div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Section6;