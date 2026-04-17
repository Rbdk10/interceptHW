import { useState } from 'react'

const GURUS = [
  { id: 1, name: 'Alex Morgan', initials: 'AM', code: 'MATH', subject: 'Mathematics', uni: 'MIT', year: '3rd Year', rating: 4.97, hasPhoto: true, bg: 'bg-cobalt' },
  { id: 2, name: 'Jordan Hayes', initials: 'JH', code: 'CHEM', subject: 'Chemistry', uni: 'Stanford', year: '4th Year', rating: 4.95, hasPhoto: true, bg: 'bg-royal' },
  { id: 3, name: 'Ryan Cooper', initials: 'RC', code: 'CS', subject: 'Computer Science', uni: 'Carnegie Mellon', year: 'Masters', rating: 5.0, hasPhoto: true, bg: 'bg-navy' },
  { id: 4, name: 'Priya Patel', initials: 'PP', code: 'ECON', subject: 'Economics', uni: 'University of Chicago', year: '3rd Year', rating: 4.91, hasPhoto: true, bg: 'bg-gold' },
  { id: 5, name: 'Marcus Williams', initials: 'MW', code: 'PHYS', subject: 'Physics', uni: 'Caltech', year: '2nd Year', rating: 4.88, hasPhoto: true, bg: 'bg-cobalt' },
  { id: 6, name: 'Sofia Reyes', initials: 'SR', code: 'LAW', subject: 'Law', uni: 'Harvard', year: '4th Year', rating: null, hasPhoto: false, bg: 'bg-gray-300' },
  { id: 7, name: 'Olivia Chen', initials: 'OC', code: 'ENG', subject: 'English', uni: 'Yale', year: '2nd Year', rating: 4.93, hasPhoto: true, bg: 'bg-royal' },
  { id: 8, name: 'Tyler Brooks', initials: 'TB', code: 'CS', subject: 'Computer Science', uni: 'UC Berkeley', year: '3rd Year', rating: 4.79, hasPhoto: true, bg: 'bg-navy' },
]

const FILTERS = ['All', 'Mathematics', 'Computer Science', 'Chemistry', 'Economics', 'Physics', 'Law', 'English']

export default function Gurus() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? GURUS : GURUS.filter((g) => g.subject === active)

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy">Our Gurus</h1>
          </div>
          <a href="/become-a-guru" className="bg-gold text-navy font-medium rounded-lg py-2 px-4 text-xs md:py-3 md:px-7 md:text-sm hover:bg-gold/90 transition-colors shrink-0 whitespace-nowrap">
            Become a Guru
          </a>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                active === filter
                  ? 'bg-navy text-gold'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Guru grid */}
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
          {filtered.map((guru) => (
            <div
              key={guru.id}
              className={`bg-white rounded-xl overflow-hidden ${
                guru.hasPhoto ? 'border border-gray-100' : 'border-2 border-dashed border-gray-200'
              }`}
            >
              {/* Image area */}
              <div className={`relative h-[220px] ${guru.bg} flex items-center justify-center`}>
                <div className={`w-20 h-20 rounded-full ${guru.hasPhoto ? 'bg-white/20' : 'bg-gray-200'} flex items-center justify-center`}>
                  <span className={`font-heading text-2xl font-bold ${guru.hasPhoto ? 'text-white' : 'text-gray-400'}`}>
                    {guru.initials}
                  </span>
                </div>

              </div>

              {/* Card body */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-base font-medium ${guru.hasPhoto ? 'text-navy' : 'text-gray-400'}`}>{guru.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-medium bg-cobalt/10 text-cobalt rounded px-2 py-0.5">{guru.code}</span>
                      <span className="text-gray-400 text-xs">{guru.subject}</span>
                    </div>
                  </div>
                  {guru.rating && (
                    <span className="text-gold font-heading text-sm font-semibold">★ {guru.rating.toFixed(2)}</span>
                  )}
                </div>

                <div className="border-t border-gray-100 mt-3 pt-3 flex items-center justify-between">
                  <p className="text-gray-400 text-xs">{guru.uni} • {guru.year}</p>
                  <button
                    disabled={!guru.hasPhoto}
                    className={`text-xs font-medium rounded-lg py-1.5 px-4 transition-colors ${
                      guru.hasPhoto
                        ? 'bg-navy text-gold hover:bg-navy/90'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Connect
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
