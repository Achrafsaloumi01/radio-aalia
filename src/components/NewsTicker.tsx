

const news = [
  'Breaking News: Nouveau single en exclusivité ce soir à 20h',
  'CAN 2025: Match Maroc vs Algérie demain à 18h',
  'Événement: Concert live ce weekend au studio',
  'Émission du jour: La Radio du Matin avec Aalia dès 8h',
  'Culture: Interview exclusive avec les artistes marocains',
]

const NewsTicker = () => {
  return (
    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 py-3 overflow-hidden relative">
      <div className="flex items-center">
        <div className="bg-purple-900 text-white px-6 py-1 font-bold text-sm uppercase flex-shrink-0">
          À la Une
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="animate-scroll flex whitespace-nowrap">
            {[...news, ...news].map((item, index) => (
              <span key={index} className="inline-block px-8 text-purple-900 font-medium">
                • {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


export default NewsTicker
