import { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Clock, SkipForward } from "lucide-react";
import { useRadio } from "../RadioContext";

const replays = [
  {
    title: "La Radio du Matin avec Aalia",
    time: "08:00 - 11:00",
    image:
      "https://images.pexels.com/photos/903171/pexels-photo-903171.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "Rap & RNB Non Stop",
    time: "14:00 - 17:00",
    image:
      "https://images.pexels.com/photos/2479312/pexels-photo-2479312.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "Les Dédicaces",
    time: "18:00 - 21:00",
    image:
      "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const LiveSection = () => {
  const { isPlaying, volume, setVolume, toggle, next } = useRadio();
  const [nowPlaying, setNowPlaying] = useState<string>("Chargement...");

  // 🧩 Fetch current track info from Icecast
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const res = await fetch(
          "https://aaliaradio.ice.infomaniak.ch/status-json.xsl"
        );
        const data = await res.json();
        const title = data?.icestats?.source?.title || "Aalia Radio";
        setNowPlaying(title);
      } catch (err) {
          console.warn("Unable to fetch metadata", err);
        }
    };

    fetchMetadata();
    const interval = setInterval(fetchMetadata, 20000); // refresh every 20s
    return () => clearInterval(interval);
  }, []);

  // 🎛️ Handle play / pause (delegated to RadioContext)
  const togglePlay = async () => {
    try {
      await toggle()
    } catch (err) {
      console.error('Playback failed:', err)
    }
  }

  // 🔊 Handle volume
  const toggleMute = () => {
    if (volume > 0) setVolume(0)
    else setVolume(0.7)
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value)
    setVolume(vol)
  };

  return (
    <>
  {/* Shared audio element lives in RadioProvider */}

      <div className="py-16 px-4 lg:px-8 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* === LIVE RADIO BOX === */}
            <div className="bg-gradient-to-br from-purple-900 to-purple-700 rounded-2xl p-8 shadow-2xl flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Écouter en Direct
                </h2>

                <div className="bg-purple-800 rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-20 h-20 bg-yellow-400 rounded-lg flex items-center justify-center">
                      <span className="text-3xl font-bold text-purple-900">A</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">Aalia Radio</h3>
                      <p className="text-purple-200 text-sm">En direct maintenant</p>
                    </div>
                    <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      LIVE
                    </div>
                  </div>

                  <div className="text-white mb-4">
                    <p className="font-semibold">En cours:</p>
                    <p className="text-lg">{nowPlaying}</p>
                  </div>
                </div>
              </div>

              {/* === PLAYER CONTROLS === */}
              <div className="bg-purple-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => void next()}
                    title="Revenir au direct"
                    className="flex items-center gap-2 bg-yellow-300 hover:bg-yellow-400 text-purple-900 font-bold px-3 py-2 rounded-full transition-all shadow-md"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => void togglePlay()}
                    className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-purple-900 font-bold px-6 py-3 rounded-full transition-all shadow-md"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-6 h-6" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-6 h-6 fill-current" />
                        Écouter
                      </>
                    )}
                  </button>
                </div>

                {/* Volume Controls */}
                <div className="flex items-center gap-3 text-white w-full sm:w-auto">
                  <button onClick={toggleMute}>
                    {volume > 0 ? (
                      <Volume2 className="w-6 h-6" />
                    ) : (
                      <VolumeX className="w-6 h-6" />
                    )}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-full sm:w-32 accent-yellow-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* === REPLAYS === */}
            <div>
              <h2 className="text-3xl font-bold text-purple-900 mb-6">
                Replays Récents
              </h2>

              <div className="space-y-4">
                {replays.map((replay, index) => (
                  <div
                    key={index}
                    className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex">
                      <div className="relative w-32 h-32 flex-shrink-0">
                        <img
                          src={replay.image}
                          alt={replay.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://images.pexels.com/photos/903171/pexels-photo-903171.jpeg?auto=compress&cs=tinysrgb&w=600";
                          }}
                        />
                        <div className="absolute inset-0 bg-purple-900 opacity-0 group-hover:opacity-60 transition-opacity flex items-center justify-center">
                          <Play className="w-8 h-8 text-white fill-current" />
                        </div>
                      </div>

                      <div className="flex-1 p-4 flex flex-col justify-center">
                        <h3 className="font-bold text-purple-900 mb-1 group-hover:text-purple-700">
                          {replay.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-purple-600">
                          <Clock className="w-4 h-4" />
                          {replay.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LiveSection;
