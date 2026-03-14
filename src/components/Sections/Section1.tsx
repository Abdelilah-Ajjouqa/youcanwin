import { IoIosArrowForward } from "react-icons/io"

const Section1 = () => {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-7">

            {/* Title */}
            <h1 className="text-[72px] md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
              Transformez chaque <div
                className="text-gradient-magic border-b-4 relative">
                produit
                <img className="absolute" src="Underline.svg" alt="underline" />
              </div> en expérience de
              jeu
            </h1>

            {/* Description */}
            <div className="text-[24px]">
              <div className=" text-custom-color leading-relaxed max-w-lg ">
                YouCanWin connecte vos marques aux fans de football à travers des mécaniques de gamification
                innovantes.
                <p className="text-black font-semibold"> Codes QR, cartes digitales, défis et récompenses.</p>
              </div>
            </div>

            {/* Static */}
            <div className="flex gap-8 text-sm md:text-base pb-2 w-full">
              <div>
                <span className="block text-[40px] font-bold text-greenStart text-magic-green-2">500K+</span>
                <span className="text-custom-color text-sm uppercase tracking-wide">Interactions/mois</span>
              </div>
              <div>
                <span className="block text-[40px] font-bold text-[#B01219]">50+</span>
                <span className="text-custom-color text-sm uppercase tracking-wide">Marques actives</span>
              </div>
              <div>
                <span className="block text-[40px] font-bold text-magic-green-2">x3.5</span>
                <span className="text-custom-color text-sm uppercase tracking-wide">ROI moyen</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#"
                className="group bg-magic-green text-white px-8 py-3.5 rounded-xl font-semibold drop-shadow-lg flex items-center gap-1.5">
                <span>
                  Voir la démo
                </span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  <IoIosArrowForward size={16} />
                </span>
              </a>
              <a href="#"
                className="bg-white border relative text-gray-700 border-gray-300 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 transition flex items-center justify-center gap-2">
                <img src="light.svg" alt="light-icon" /> Comment ça marche
              </a>
            </div>

            <div className="pt-2">
              <div className="h-px w-full max-w-160 bg-[#E2E8F0]"></div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-[#64748B] uppercase tracking-widest mb-4">Ils nous font confiance</p>
              <div className="flex gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                <div className="text-sm text-[#64748B]">Maroc Telecom</div>
                <div className="text-sm text-[#64748B]">Inwi</div>
                <div className="text-sm text-[#64748B]">Orange</div>
                <div className="text-sm text-[#64748B]">Carrefour</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <img src="PhoneImage.png" alt="YouCanWin App Interface"
              className="w-full h-auto max-w-130 lg:max-w-145 object-contain drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section1