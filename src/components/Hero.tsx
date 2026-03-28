import { motion } from 'motion/react';
import { ChevronRight, Satellite } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10 bg-transparent">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-cyan/5 rounded-none blur-[120px] -z-10" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-none blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-none glass-panel mb-8"
        >
          <Satellite className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-medium text-gray-300 uppercase tracking-wider">
            IEEE CS Society MITS Gwalior Presents
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-[#d7e3fc] leading-tight mb-6 tracking-tight"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-blue-500 neon-text-glow">
            ORBITX
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10"
        >
          Join the ultimate national-level hackathon. Build the future of space exploration with Artificial Intelligence. Push boundaries, solve real-world orbital challenges, and launch your ideas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#register"
            className="cursor-target group relative px-8 py-4 rounded-none bg-neon-cyan text-space-dark font-bold text-lg overflow-hidden neon-glow w-full sm:w-auto"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out" />
            <span className="relative flex items-center justify-center gap-2">
              Initialize Launch <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a
            href="#about"
            className="cursor-target px-8 py-4 rounded-none glass-panel text-[#d7e3fc] font-medium text-lg hover:bg-white/5 transition-colors w-full sm:w-auto"
          >
            Explore Mission
          </a>
        </motion.div>

      </div>
    </section>
  );
}
