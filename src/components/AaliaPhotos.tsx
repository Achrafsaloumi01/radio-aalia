import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const AaliaPhotos = () => {
  const images = [
    "/aalia/photo1.jpg",
    "/aalia/photo2.jpg",
    "/aalia/photo3.jpg",
    "/aalia/photo4.jpg",
    "/aalia/photo5.jpg"
  ];

  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const openModal = (index: number) => {
    setCurrent(index);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-purple-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-purple-900 mb-8">
          Aalia Radio Photos
        </h2>

        {/* === Slider === */}
        <div className="relative flex items-center justify-center overflow-hidden">
          {/* Prev Button */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-4 z-10 bg-purple-800 text-white p-2 rounded-full hover:bg-purple-700 transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div
            className={`flex transition-transform duration-500 ease-in-out ${
              isMobile ? "" : "gap-4"
            }`}
            style={{
              transform: isMobile
                ? `translateX(-${current * 100}%)`
                : `translateX(-${current * (100 / 3)}%)`,
            }}
          >
            {images.map((src, index) => (
              <div
                key={index}
                className={`${
                  isMobile
                    ? "min-w-full"
                    : "min-w-[33.3333%]"
                } flex justify-center`}
              >
                <img
                  src={src}
                  alt={`Aalia Radio ${index + 1}`}
                  className="
                    rounded-xl shadow-lg cursor-pointer
                    w-full h-[250px] sm:h-[350px] md:h-[400px]
                    object-cover
                  "
                  onClick={() => openModal(index)}
                />
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-4 z-10 bg-purple-800 text-white p-2 rounded-full hover:bg-purple-700 transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* === Dots === */}
        <div className="flex justify-center mt-6 gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                index === current
                  ? "bg-purple-800"
                  : "bg-purple-400 hover:bg-purple-600"
              } transition`}
            ></button>
          ))}
        </div>
      </div>

      {/* === Fullscreen Modal === */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[9999] px-4"
          style={{ paddingBottom: "80px" }} // space for player bar
          onClick={(e) => e.target === e.currentTarget && closeModal()} // click outside closes
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="fixed top-4 right-4 md:top-6 md:right-6 z-[10000] text-white bg-purple-700 hover:bg-purple-600 p-3 rounded-full transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-5xl flex items-center justify-center">
            <img
              src={images[current]}
              alt="Aalia Radio"
              className="w-full max-h-[calc(100vh-100px)] object-contain rounded-lg shadow-2xl"
            />

            {/* Modal Navigation */}
            <div className="absolute inset-0 flex justify-between items-center px-4">
              <button
                onClick={prevSlide}
                className="text-white bg-purple-700 hover:bg-purple-600 p-2 rounded-full"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={nextSlide}
                className="text-white bg-purple-700 hover:bg-purple-600 p-2 rounded-full"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AaliaPhotos;
