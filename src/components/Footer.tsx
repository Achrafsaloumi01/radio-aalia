
import { Instagram, Facebook, Twitter } from 'lucide-react'

const navigationLinks = [
  'Accueil', 'Émissions', 'Vidéos / Podcasts', 'CAN 2025', 'Culture',
  'Lifestyle', 'News', 'Événements', 'À propos', 'Contact'
]

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-purple-900 to-purple-950 text-white pt-16 pb-24 lg:pb-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="mb-4">
              <img
                src="/Logo.png"
                alt="Aalia Radio"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-purple-200 leading-relaxed">
              Votre station pour la culture, le sport et la musique marocaine.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Navigation</h3>
            <ul className="grid grid-cols-2 gap-2">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-purple-300 hover:text-yellow-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-12 h-12 bg-purple-800 hover:bg-yellow-400 rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Instagram className="w-6 h-6 text-white group-hover:text-purple-900" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-purple-800 hover:bg-yellow-400 rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Facebook className="w-6 h-6 text-white group-hover:text-purple-900" />
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-purple-800 hover:bg-yellow-400 rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Twitter className="w-6 h-6 text-white group-hover:text-purple-900" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-800 pt-8 text-center text-purple-300 text-sm">
          <p>&copy; 2025 Aalia Radio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
