import { motion } from 'motion/react';
import { Database, Shield, Zap, Radio } from 'lucide-react';

export default function Tracks() {
  const tracks = [
    {
      icon: <Database className="w-6 h-6 text-neon-cyan" />,
      title: "Data Processing & Analytics",
      description: "Build AI models to process massive datasets from Earth observation satellites, identifying patterns in climate change, urban development, or natural disasters."
    },
    {
      icon: <Shield className="w-6 h-6 text-neon-cyan" />,
      title: "Spacecraft Autonomy",
      description: "Develop algorithms for autonomous navigation, hazard avoidance, and decision-making for rovers and deep-space probes."
    },
    {
      icon: <Radio className="w-6 h-6 text-neon-cyan" />,
      title: "Communication & Signal",
      description: "Use machine learning to enhance deep-space communication, reduce signal noise, and predict optimal transmission windows."
    },
    {
      icon: <Zap className="w-6 h-6 text-neon-cyan" />,
      title: "Resource Optimization",
      description: "Create AI systems for managing life support, power distribution, and predictive maintenance on long-duration space missions."
    }
  ];

  return (
    <section id="tracks" className="py-24 relative z-10 bg-transparent border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc] mb-4"
          >
            PROBLEM <span className="text-neon-cyan">TRACKS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Select your trajectory. These are the core challenges you can tackle during the hackathon.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tracks.map((track, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="cursor-target glass-panel p-8 rounded-none relative overflow-hidden group"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 rounded-none blur-3xl group-hover:bg-neon-cyan/10 transition-colors" />
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-12 h-12 rounded-none bg-space-dark border border-neon-cyan/30 flex items-center justify-center shrink-0 neon-glow">
                  {track.icon}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#d7e3fc] mb-3">{track.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{track.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
