export default function Home() {
  return (
    <div className="font-body">
      {/* ── HERO ── */}
      <section className="relative bg-navy py-16 px-8 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-120px] left-[-80px] w-[400px] h-[400px] rounded-full bg-royal opacity-30 blur-[100px]" />
        <div className="absolute bottom-[-100px] right-[-60px] w-[350px] h-[350px] rounded-full bg-cobalt opacity-20 blur-[100px]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Pill */}
          <span className="inline-block mb-6 px-5 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium">
            University homework help, reimagined
          </span>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Connect with a <span className="text-gold">Guru</span> who gets it.
          </h1>

          <p className="text-champagne text-lg max-w-2xl mx-auto mb-10">
            Post your toughest assignments and get paired with a verified Guru who specialises in your subject.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="#" className="bg-gold text-navy font-medium rounded-lg py-3 px-7 hover:bg-gold/90 transition-colors">
              Post a request
            </a>
            <a href="#" className="border border-white text-white font-medium rounded-lg py-3 px-7 hover:bg-white/10 transition-colors">
              Become a Guru
            </a>
          </div>

          {/* Stats */}
          <div className="border-t border-white/10 pt-8 flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { value: '2,400+', label: 'Active Gurus' },
              { value: '18,000+', label: 'Requests solved' },
              { value: '4.9★', label: 'Average rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl md:text-3xl font-bold text-gold">{stat.value}</p>
                <p className="text-champagne text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-offwhite py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy text-center mb-12">
            How it works
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '1', title: 'Post your request', desc: 'Describe your assignment, set a deadline, and choose your subject.' },
              { num: '2', title: 'A Guru claims it', desc: 'Verified Gurus in your subject area review and claim your request.' },
              { num: '3', title: 'Get it solved', desc: 'Your Guru works through the problem and delivers a clear solution.' },
              { num: '4', title: 'Rate your Guru', desc: 'Leave a rating to help the community find the best Gurus.' },
            ].map((step) => (
              <div key={step.num} className="bg-white rounded-xl border border-gray-100 p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-navy text-gold font-heading font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BROWSE BY SUBJECT ── */}
      <section className="bg-white py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy text-center mb-12">
            Browse by subject
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: '∑', name: 'Mathematics', count: 340 },
              { icon: '⚗', name: 'Chemistry', count: 215 },
              { icon: '💻', name: 'Computer Science', count: 410 },
              { icon: '⚛', name: 'Physics', count: 195 },
              { icon: '📈', name: 'Economics', count: 180 },
              { icon: '✏', name: 'English', count: 260 },
              { icon: '🧬', name: 'Biology', count: 205 },
              { icon: '⚖', name: 'Law', count: 150 },
            ].map((subject) => (
              <a
                key={subject.name}
                href="#"
                className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 hover:border-gold/40 transition-colors"
              >
                <span className="text-2xl">{subject.icon}</span>
                <div>
                  <p className="text-navy font-medium text-sm">{subject.name}</p>
                  <p className="text-gray-400 text-xs">{subject.count} Gurus</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOP GURUS ── */}
      <section className="bg-offwhite py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy text-center mb-12">
            Top Gurus
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { initials: 'JM', name: 'James Miller', uni: 'UCT • 3rd Year', subjects: ['Mathematics', 'Physics'], rating: 4.9 },
              { initials: 'SK', name: 'Sarah Khumalo', uni: 'Wits • 4th Year', subjects: ['Chemistry', 'Biology'], rating: 4.8 },
              { initials: 'DP', name: 'David Pretorius', uni: 'Stellenbosch • 2nd Year', subjects: ['Computer Science'], rating: 5.0 },
              { initials: 'LN', name: 'Lerato Nkosi', uni: 'UJ • 3rd Year', subjects: ['Economics', 'Law'], rating: 4.7 },
            ].map((guru) => (
              <div key={guru.name} className="bg-white rounded-xl border border-gray-100 p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-navy text-gold font-heading font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {guru.initials}
                </div>
                <h3 className="font-medium text-navy text-base">{guru.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{guru.uni}</p>
                <div className="flex flex-wrap justify-center gap-2 mb-3">
                  {guru.subjects.map((s) => (
                    <span key={s} className="text-xs bg-cobalt/10 text-cobalt rounded-full px-3 py-1">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-gold font-heading font-semibold mb-4">{guru.rating} ★</p>
                <a href="#" className="inline-block bg-navy text-gold font-medium rounded-lg py-2 px-6 text-sm hover:bg-navy/90 transition-colors">
                  Connect
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE REQUESTS ── */}
      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy text-center mb-12">
            Live requests
          </h2>

          <div className="flex flex-col gap-4">
            {[
              { border: 'border-l-cobalt', subject: 'Mathematics', title: 'Help with linear algebra proofs — eigenvalues & eigenvectors', time: '12 min ago', uni: 'UCT', urgency: 'Urgent', urgencyColor: 'bg-amber-100 text-amber-700' },
              { border: 'border-l-gold', subject: 'Computer Science', title: 'Binary search tree implementation in Python', time: '34 min ago', uni: 'Wits', urgency: 'Normal', urgencyColor: 'bg-green-100 text-green-700' },
              { border: 'border-l-cobalt', subject: 'Economics', title: 'Supply & demand curve analysis — micro assignment', time: '1 hr ago', uni: 'Stellenbosch', urgency: 'Urgent', urgencyColor: 'bg-amber-100 text-amber-700' },
            ].map((req) => (
              <div key={req.title} className={`bg-white rounded-xl border border-gray-100 border-l-4 ${req.border} p-6 flex flex-col sm:flex-row sm:items-center gap-4`}>
                <div className="flex-1">
                  <span className="text-xs font-medium text-cobalt bg-cobalt/10 rounded-full px-3 py-1">{req.subject}</span>
                  <h3 className="text-navy font-medium mt-2">{req.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{req.time} • {req.uni}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium rounded-full px-3 py-1 ${req.urgencyColor}`}>{req.urgency}</span>
                  <a href="#" className="bg-cobalt text-white font-medium rounded-lg py-2 px-5 text-sm hover:bg-cobalt/90 transition-colors">
                    Claim
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative bg-navy py-16 px-8 overflow-hidden">
        <div className="absolute top-[-80px] right-[-60px] w-[300px] h-[300px] rounded-full bg-royal opacity-30 blur-[100px]" />
        <div className="absolute bottom-[-80px] left-[-60px] w-[250px] h-[250px] rounded-full bg-cobalt opacity-20 blur-[100px]" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-champagne text-lg mb-8">
            Whether you need help or want to share your knowledge — there's a place for you here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="bg-gold text-navy font-medium rounded-lg py-3 px-7 hover:bg-gold/90 transition-colors">
              Post a request
            </a>
            <a href="#" className="border border-white text-white font-medium rounded-lg py-3 px-7 hover:bg-white/10 transition-colors">
              Become a Guru
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-footer py-8 px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-heading text-gold font-bold text-lg">interceptHW</span>
          <p className="text-gray-500 text-sm">© 2026 interceptHW. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
