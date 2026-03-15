import { IoIosArrowForward } from "react-icons/io"
import { Logo } from "../UI/Logo"


const Navbar = () => {
    return (
        <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="shrink-0 flex items-center gap-2">
                        {/* Logo */}
                        <Logo />
                        <div className="flex text-lg">
                            <b className="text-red-500">You</b>
                            <b className="text-black">can</b>
                            <b className="text-green-800">win</b>
                        </div>
                    </div>

                    {/* links */}
                    <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-[#334155]">
                        <a href="#pricing-plans" className="hover:text-green-600 transition">Nos offres</a>
                        <a href="#game-catalog" className="hover:text-green-600 transition">Nos jeux</a>
                        <a href="#game-catalog" className="hover:text-green-600 transition">Album 2025</a>
                        <a href="#about" className="hover:text-green-600 transition">À propos</a>
                        <a href="#demo-cta"
                            className="group bg-magic-green text-white drop-shadow-lg px-5 py-2.5 gap-2 rounded-lg flex items-center">
                            <span>
                                Demander une démo
                            </span>
                            <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                                <IoIosArrowForward size={16} />
                            </span>
                        </a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button className="text-gray-600 text-2xl"><i className="fas fa-bars"></i></button>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar