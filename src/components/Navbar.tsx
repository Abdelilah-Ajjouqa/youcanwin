const Navbar = () => {
    return (
        <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="shrink-0 flex items-center gap-2">
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_dd_223_315)">
                                <rect x="5" y="1" width="40" height="40" rx="12" fill="url(#paint0_linear_223_315)" />
                                <path d="M34.1667 14.3333H30.5556V12.9444C30.5556 12.4826 30.184 12.1111 29.7222 12.1111H20.2778C19.816 12.1111 19.4444 12.4826 19.4444 12.9444V14.3333H15.8333C15.3715 14.3333 15 14.7049 15 15.1667V17.1111C15 18.3507 15.7813 19.625 17.1493 20.6076C18.2431 21.3958 19.5729 21.8958 20.9688 22.0556C22.059 23.8646 23.3333 24.6111 23.3333 24.6111V27.1111H21.6667C20.441 27.1111 19.4444 27.8299 19.4444 29.0556V29.4722C19.4444 29.7014 19.6319 29.8889 19.8611 29.8889H30.1389C30.3681 29.8889 30.5556 29.7014 30.5556 29.4722V29.0556C30.5556 27.8299 29.559 27.1111 28.3333 27.1111H26.6667V24.6111C26.6667 24.6111 27.941 23.8646 29.0313 22.0556C30.4306 21.8958 31.7604 21.3958 32.8507 20.6076C34.2153 19.625 35 18.3507 35 17.1111V15.1667C35 14.7049 34.6285 14.3333 34.1667 14.3333ZM18.4479 18.8056C17.6007 18.1944 17.2222 17.5139 17.2222 17.1111V16.5556H19.4514C19.4861 17.6875 19.6528 18.6806 19.8958 19.5486C19.3715 19.3681 18.8819 19.1181 18.4479 18.8056ZM32.7778 17.1111C32.7778 17.6701 32.1632 18.3646 31.5521 18.8056C31.1181 19.1181 30.625 19.3681 30.1007 19.5486C30.3438 18.6806 30.5104 17.6875 30.5451 16.5556H32.7778V17.1111Z" fill="white" />
                            </g>
                            <defs>
                                <filter id="filter0_dd_223_315" x="0" y="0" width="50" height="50" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                    <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_223_315" />
                                    <feOffset dy="2" />
                                    <feGaussianBlur stdDeviation="2" />
                                    <feComposite in2="hardAlpha" operator="out" />
                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_223_315" />
                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                    <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_223_315" />
                                    <feOffset dy="4" />
                                    <feGaussianBlur stdDeviation="3" />
                                    <feComposite in2="hardAlpha" operator="out" />
                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                                    <feBlend mode="normal" in2="effect1_dropShadow_223_315" result="effect2_dropShadow_223_315" />
                                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_223_315" result="shape" />
                                </filter>
                                <linearGradient id="paint0_linear_223_315" x1="5" y1="1" x2="45" y2="41" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#16A34A" />
                                    <stop offset="1" stopColor="#0B6B3A" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="flex text-lg">
                            <b className="text-red-500">You</b>
                            <b className="text-black">can</b>
                            <b className="text-green-800">win</b>
                        </div>

                    </div>
                    <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-600">
                        <a href="#" className="hover:text-green-600 transition">Nos offres</a>
                        <a href="#" className="hover:text-green-600 transition">Nos jeux</a>
                        <a href="#" className="hover:text-green-600 transition">Album 2025</a>
                        <a href="#" className="hover:text-green-600 transition">À propos</a>
                        <a href="#"
                            className="bg-magic-green text-white px-5 py-2.5 gap-2 rounded-lg hover:shadow-lg hover:opacity-90 transition transform hover:-translate-y-0.5">
                            Demander une démo {'>'} <i className="fas fa-chevron-right ml-1 text-xs"></i>
                        </a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button className="text-gray-600 text-2xl"><i className="fas fa-bars"></i></button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar