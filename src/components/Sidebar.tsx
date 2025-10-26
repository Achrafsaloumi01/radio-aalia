import { Home, Star, Video, Trophy, Palette, Heart, Newspaper, Calendar, Info, Mail, Menu, X } from 'lucide-react'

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

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  return (
    <>
      <button
        onClick={onToggle}
        className="hidden lg:flex fixed top-4 left-4 z-[60] w-12 h-12 bg-purple-900 hover:bg-purple-800 rounded-lg items-center justify-center transition-all duration-300 shadow-xl"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </button>

      <div
        className={`hidden lg:block fixed left-0 top-0 h-full bg-gradient-to-b from-purple-900 to-purple-700 shadow-xl z-50 transition-all duration-300 ${
          isOpen ? 'w-64' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col h-full py-6">
          {/* Menu Label */}
          <div className="px-6 pt-20 pb-4">
            <div className="text-yellow-400 font-bold text-lg uppercase tracking-wide">
              Menu
            </div>
          </div>

          <nav className="flex-1 flex flex-col gap-2 px-4 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className="group flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-purple-800 transition-all duration-200 text-left"
              >
                <item.icon className="w-5 h-5 text-purple-100 group-hover:text-yellow-400 transition-colors flex-shrink-0" />
                <span className="text-white font-medium whitespace-nowrap group-hover:text-yellow-400 transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}

export default Sidebar
