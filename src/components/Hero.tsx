import { Play } from 'lucide-react'

const Hero = () => {
  return (
    <div className="relative h-[550px] sm:h-[600px] lg:h-[700px] bg-gradient-to-br from-purple-900 via-purple-800 to-purple-600 overflow-hidden">
      {/* Overlay for darkening */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1920')]
        bg-cover bg-center mix-blend-overlay"
      ></div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 sm:px-8 md:px-10 z-10">
        <div className="max-w-3xl w-full">
          {/* Live Badge */}
          <div className="mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold animate-pulse">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              EN DIRECT
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-snug sm:leading-tight">
            LE SON D'AUJOURD'HUI,
            <br />
            <span className="text-yellow-400">L'ÂME DE TOUJOURS</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 mb-6 sm:mb-8 px-2">
            Votre station pour la culture, le sport et la musique marocaine
          </p>

          {/* Button */}
          <button className="group bg-yellow-400 hover:bg-yellow-500 text-purple-900 font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-2 sm:gap-3 mx-auto">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            ÉCOUTER EN DIRECT
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
};

export default Hero
