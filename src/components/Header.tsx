
import { Menu } from 'lucide-react'

interface HeaderProps {
  onMenuClick: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 bg-gradient-to-r from-purple-900 to-purple-700 shadow-lg z-40 px-4 py-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-purple-800 transition-colors"
        >
          <Menu className="w-6 h-6 text-white" />
        </button>
        
        <div className="flex items-center justify-center flex-1">
          <img
            src="/Logo.png"
            alt="Aalia Radio"
            className="h-10 w-auto object-contain"
          />
        </div>
        
        <div className="w-10"></div>
      </div>
    </header>
  )
}

export default Header
