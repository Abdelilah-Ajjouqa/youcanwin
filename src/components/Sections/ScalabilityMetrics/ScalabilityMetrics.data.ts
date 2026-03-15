import { CiCloudOn } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoAlbumsOutline } from "react-icons/io5";
import { LuEarth } from "react-icons/lu";
import { MdOutlineQrCode2 } from "react-icons/md";

export const metrics = [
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