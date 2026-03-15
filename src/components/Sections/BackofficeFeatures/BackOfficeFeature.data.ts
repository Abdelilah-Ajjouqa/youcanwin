import { BsCloudDownload } from "react-icons/bs";
import { GiSettingsKnobs } from "react-icons/gi";
import { HiOutlineGift, HiOutlineUserGroup } from "react-icons/hi";
import { IoAlbumsOutline, IoNotificationsOutline } from "react-icons/io5";
import { MdOutlineQrCode2 } from "react-icons/md";
import { SiSimpleanalytics } from "react-icons/si";

export const backofficeFeatures = [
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