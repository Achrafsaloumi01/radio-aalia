
import { Palette, Trophy, Music, Heart } from 'lucide-react'

const sections = [
  {
    icon: Palette,
    title: 'Culture',
    description: 'Découvrez l\'art et la culture marocaine',
    color: 'from-purple-600 to-purple-800',
    image: 'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    icon: Trophy,
    title: 'Sport',
    description: 'Suivez l\'actualité sportive en direct',
    color: 'from-blue-600 to-blue-800',
    image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    icon: Music,
    title: 'Musique',
    description: 'Les meilleurs sons du Maroc et d\'ailleurs',
    color: 'from-pink-600 to-pink-800',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    icon: Heart,
    title: 'Lifestyle',
    description: 'Tendances, mode et art de vivre',
    color: 'from-orange-600 to-orange-800',
    image: 'https://images.pexels.com/photos/1458457/pexels-photo-1458457.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
]

const FeaturedSections = () => {
  return (
    <div className="py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-purple-900 mb-12 text-center">
          Rubriques à la Une
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-300"
            >
              <img
                src={section.image}
                alt={section.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className={`absolute inset-0 bg-gradient-to-t ${section.color} opacity-80 group-hover:opacity-90 transition-opacity`}></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <section.icon className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-2">{section.title}</h3>
                <p className="text-sm opacity-90">{section.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeaturedSections
