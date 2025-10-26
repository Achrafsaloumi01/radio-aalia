
import { X, Home, Star, Video, Trophy, Palette, Heart, Newspaper, Calendar, Info, Mail } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { icon: Home, label: 'Accueil', id: 'accueil' },
  { icon: Star, label: 'Émissions', id: 'emissions' },
  { icon: Video, label: 'Vidéos / Podcasts', id: 'videos' },
  { icon: Trophy, label: 'CAN 2025', id: 'can' },
  { icon: Palette, label: 'Culture', id: 'culture' },
  { icon: Heart, label: 'Lifestyle', id: 'lifestyle' },
  { icon: Newspaper, label: 'News', id: 'news' },
  { icon: Calendar, label: 'Événements', id: 'events' },
  { icon: Info, label: 'À propos', id: 'about' },
  { icon: Mail, label: 'Contact', id: 'contact' },
]

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden"
        onClick={onClose}
      />

      <div className="fixed left-0 top-0 bottom-0 w-80 bg-gradient-to-b from-purple-900 to-purple-700 shadow-2xl z-50 lg:hidden overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-end mb-4">
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-purple-800 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Menu Label */}
          <div className="mb-6">
            <div className="text-yellow-400 font-bold text-lg uppercase tracking-wide">
              Menu
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={onClose}
                className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-purple-800 transition-all duration-200 text-left"
              >
                <item.icon className="w-5 h-5 text-purple-100" />
                <span className="text-white font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}

export default MobileMenu
