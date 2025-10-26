
import { Users } from "lucide-react";

const MobileApps = () => {
  return (
    <section className="bg-gradient-to-b from-purple-900 to-purple-950 text-white pt-16 pb-24 lg:pb-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">
                Téléchargez l'application
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Emportez Aalia Radio partout avec vous
            </h2>

            <p className="text-xl text-red-100 mb-8 leading-relaxed">
              Téléchargez notre application mobile et profitez de votre radio
              préférée où que vous soyez
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-14 hover:opacity-80 transition-opacity"
                />
              </a>
              <a href="#" className="inline-block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  className="h-14 hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80"
                alt="Mobile App"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApps;
