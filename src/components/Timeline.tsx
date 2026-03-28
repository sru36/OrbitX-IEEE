import { motion } from 'motion/react';

export default function Timeline() {
  const events = [
    { date: "6 March - 15 April", title: "Registration Phase", desc: "Form your crew and register for the mission." },
    { date: "13 Mar - 24 April", title: "Prototype Submission", desc: "Develop and submit your initial AI models and concepts." },
    { date: "29 Apr - 28 May", title: "Prototype Evaluation", desc: "Expert panel reviews submissions for viability and innovation." },
    { date: "29 May", title: "Top 100 Announcement", desc: "The top 100 teams advance to the next stage." },
    { date: "30 May - 9 June", title: "Live Product Hosting", desc: "Deploy your solutions to a live environment." },
    { date: "1 June", title: "Induction Session", desc: "Mentorship and guidance for the final stretch." },
    { date: "20 June", title: "Top 10 Finalists", desc: "The elite teams are selected for the grand finale." },
    { date: "Last week of June", title: "Grand Finale (Virtual)", desc: "Live pitches and winner announcements." }
  ];

  return (
    <section id="timeline" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc] mb-4"
          >
            MISSION <span className="text-neon-cyan">TIMELINE</span>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan/0 via-neon-cyan/50 to-neon-cyan/0 md:-translate-x-1/2" />

          <div className="space-y-12">
            {events.map((event, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-none bg-space-dark border-2 border-neon-cyan transform -translate-x-1/2 mt-1.5 neon-glow z-10" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'
                }`}>
                  <div className="cursor-target glass-panel p-6 rounded-none hover:border-neon-cyan/30 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(215,227,252,0.15)] hover:z-10 hover:border-white/20">
                    <div className="font-mono text-neon-cyan text-sm mb-2">{event.date}</div>
                    <h3 className="font-display text-xl font-bold text-[#d7e3fc] mb-2">{event.title}</h3>
                    <p className="text-gray-400 text-sm">{event.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
