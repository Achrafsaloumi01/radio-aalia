import { Play, Pause, Volume2, MessageCircle, SkipForward } from 'lucide-react'
import { useRadio } from '../RadioContext'

interface RadioPlayerProps {
  isSidebarOpen: boolean
}

const RadioPlayer = ({ isSidebarOpen }: RadioPlayerProps) => {
  const { isPlaying, volume, setVolume, toggle, next } = useRadio()

  return (
    <>
  {/* audio element is provided by RadioProvider (shared across app) */}
      <div className={`fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 shadow-2xl z-50 border-t-4 border-yellow-400 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}`}>
        <div className="px-4 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <img
                src="/Logo.png"
                alt="Aalia Radio"
                className="w-12 h-12 object-contain flex-shrink-0"
              />

              <div className="min-w-0 flex-1">
                <div className="text-white font-bold text-sm truncate">
                  Aalia Radio
                </div>
                <div className="text-purple-300 text-xs truncate">
                  Rap & RNB Non Stop - Fred
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center flex-1 gap-4">
              <button
                onClick={() => next()}
                title="Revenir au direct"
                className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-yellow-300 hover:bg-yellow-400 flex items-center justify-center transition-all duration-200 shadow-md"
              >
                <SkipForward className="w-5 h-5 text-purple-900" />
              </button>

              <button
                onClick={() => void toggle()}
                className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-yellow-400 hover:bg-yellow-500 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-xl"
              >
                {isPlaying ? (
                  <Pause className="w-7 h-7 lg:w-8 lg:h-8 text-purple-900 fill-current" />
                ) : (
                  <Play className="w-7 h-7 lg:w-8 lg:h-8 text-purple-900 fill-current ml-1" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 flex-1 justify-end">
              <div className="hidden md:flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-white" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={Math.round(volume * 100)}
                  onChange={(e) => setVolume(parseInt(e.target.value, 10) / 100)}
                  className="w-24 h-2 bg-purple-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <span className="text-white text-sm w-8">{Math.round(volume * 100)}%</span>
              </div>

              <button className="bg-yellow-400 hover:bg-yellow-500 text-purple-900 font-bold px-4 py-2 rounded-full transition-colors hidden lg:flex items-center gap-2 text-sm">
                <MessageCircle className="w-4 h-4" />
                Envoyer un message
              </button>

              <button className="lg:hidden w-10 h-10 bg-yellow-400 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5 text-purple-900" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default RadioPlayer
