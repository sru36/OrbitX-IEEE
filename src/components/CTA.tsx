import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

export default function CTA() {
  return (
    <section id="register" className="py-32 relative z-10 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="cursor-target glass-panel rounded-none p-12 md:p-20 relative overflow-hidden transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(215,227,252,0.15)] hover:z-10 hover:border-white/20"
        >
          {/* Background effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-neon-cyan/10 to-transparent opacity-50 pointer-events-none" />
          
          <h2 className="font-display text-4xl md:text-6xl font-black text-[#d7e3fc] mb-6">
            READY TO <span className="text-neon-cyan">LAUNCH?</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Secure your spot in the most anticipated Space Tech AI hackathon of the year. 
            The countdown has begun.
          </p>
          
          <a
            href="https://forms.google.com" // Replace with actual form link
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target inline-flex items-center gap-3 px-10 py-5 rounded-none bg-neon-cyan text-space-dark font-bold text-xl hover:scale-105 transition-transform duration-300 neon-glow"
          >
            Initialize Registration <ExternalLink className="w-6 h-6" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
