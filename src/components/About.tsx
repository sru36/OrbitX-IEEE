import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc]">
              THE <span className="text-neon-cyan">MISSION</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Space exploration is entering a new era, driven by data and artificial intelligence. 
              The OrbitX Hackathon challenges the brightest minds to build innovative AI solutions 
              for real-world space technology problems.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Hosted by the IEEE CS Society of MITS Gwalior, this national-level event brings together 
              developers, data scientists, and space enthusiasts to push the boundaries of what's possible 
              in orbit and beyond.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-none bg-gradient-to-tr from-neon-cyan/20 to-blue-600/20 blur-3xl absolute inset-0" />
            <div className="glass-panel rounded-none p-8 relative border border-white/10 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50" />
              <div className="font-mono text-sm text-neon-cyan mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-none bg-neon-cyan animate-pulse" />
                TRANSMISSION INCOMING
              </div>
              <div className="space-y-4 font-mono text-gray-300 text-sm">
                <p>{`> INITIALIZING PROTOCOLS... OK`}</p>
                <p>{`> ESTABLISHING UPLINK... OK`}</p>
                <p>{`> LOADING MISSION PARAMETERS...`}</p>
                <p className="text-neon-cyan">{`> READY FOR INNOVATION.`}</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
