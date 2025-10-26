import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const schedule = [
  {
    day: 'Lundi',
    programs: [
      { time: '08:00', name: 'La Radio du Matin', host: 'avec Aalia' },
      { time: '12:00', name: 'Déjeuner en Musique', host: 'avec Omar' },
      { time: '16:00', name: 'Drive Time', host: 'avec Sara' },
    ]
  },
  {
    day: 'Mardi',
    programs: [
      { time: '08:00', name: 'Morning Vibes', host: 'avec Karim' },
      { time: '12:00', name: 'Midi Express', host: 'avec Leila' },
      { time: '16:00', name: 'Rap & RNB', host: 'avec Fred' },
    ]
  },
  {
    day: 'Mercredi',
    programs: [
      { time: '08:00', name: 'Le Réveil', host: 'avec Aalia' },
      { time: '12:00', name: 'Culture Mag', host: 'avec Yasmine' },
      { time: '16:00', name: 'Sport Time', host: 'avec Mehdi' },
    ]
  },
  {
    day: 'Jeudi',
    programs: [
      { time: '08:00', name: 'Jeudi Matin', host: 'avec Omar' },
      { time: '12:00', name: 'Les Hits du Moment', host: 'avec Sara' },
      { time: '16:00', name: 'Urban Sound', host: 'avec Fred' },
    ]
  },
  {
    day: 'Vendredi',
    programs: [
      { time: '08:00', name: 'Good Morning', host: 'avec Aalia' },
      { time: '12:00', name: 'Weekend Preview', host: 'avec Karim' },
      { time: '16:00', name: 'Party Mix', host: 'avec Leila' },
    ]
  },
  {
    day: 'Samedi',
    programs: [
      { time: '10:00', name: 'Weekend Show', host: 'avec Sara' },
      { time: '14:00', name: 'Les Dédicaces', host: 'avec Omar' },
      { time: '18:00', name: 'Saturday Night', host: 'avec Fred' },
    ]
  },
  {
    day: 'Dimanche',
    programs: [
      { time: '10:00', name: 'Dimanche Détente', host: 'avec Yasmine' },
      { time: '14:00', name: 'Classic Hits', host: 'avec Mehdi' },
      { time: '18:00', name: 'Sunday Session', host: 'avec Aalia' },
    ]
  },
]

const ProgramSchedule = () => {
  const getCurrentDayIndex = () => {
    const today = new Date().getDay()
    return today === 0 ? 6 : today - 1 // Convert Sunday (0) to 6
  }

  const [activeDay, setActiveDay] = useState(getCurrentDayIndex())

  const handleDayClick = (index: number) => {
    setActiveDay(index)
  }

  return (
    <div className="py-16 px-4 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-purple-900 mb-12 text-center">
          Programme de la Semaine
        </h2>

        {/* Desktop View */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-7 border-b border-purple-200">
            {schedule.map((day, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900 to-purple-700 text-white p-4 text-center font-bold border-r border-purple-600 last:border-r-0"
              >
                {day.day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {schedule.map((day, dayIndex) => (
              <div
                key={dayIndex}
                className="border-r border-purple-100 last:border-r-0 p-4 space-y-4"
              >
                {day.programs.map((program, progIndex) => (
                  <div
                    key={progIndex}
                    className="bg-purple-50 rounded-lg p-3 hover:bg-purple-100 transition-colors cursor-pointer"
                  >
                    <div className="text-purple-900 font-bold text-sm mb-1">
                      {program.time}
                    </div>
                    <div className="text-purple-800 font-semibold text-xs mb-1">
                      {program.name}
                    </div>
                    <div className="text-purple-600 text-xs">
                      {program.host}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden">
          {/* Day Selector - Horizontal Scrolling */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-4">
            <div className="bg-gradient-to-br from-purple-900 to-purple-700 p-4">
              <div className="text-white text-lg font-bold mb-4 text-center">
                {schedule[activeDay].day}
              </div>
              
              <div className="px-2">
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
                  {schedule.map((day, index) => (
                    <button
                      key={index}
                      onClick={() => handleDayClick(index)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap flex-shrink-0 ${
                        activeDay === index
                          ? 'bg-yellow-400 text-purple-900'
                          : 'bg-purple-800 text-white hover:bg-purple-700'
                      }`}
                    >
                      {day.day.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Program List for Selected Day */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-4 space-y-4">
              {schedule[activeDay].programs.map((program, progIndex) => (
                <div
                  key={progIndex}
                  className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 border-l-4 border-yellow-400"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-purple-900 font-bold text-lg">
                      {program.time}
                    </div>
                  </div>
                  <div className="text-purple-800 font-semibold text-base mb-1">
                    {program.name}
                  </div>
                  <div className="text-purple-600 text-sm">
                    {program.host}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <button className="bg-purple-900 hover:bg-purple-800 text-white font-bold px-8 py-3 rounded-full transition-colors inline-flex items-center gap-2">
            Voir Plus
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProgramSchedule
