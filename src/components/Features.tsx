import { motion } from 'motion/react';
import { Rocket, Cpu, Globe, Zap } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Globe className="w-8 h-8 text-neon-cyan" />,
      title: "Orbital Analytics",
      description: "Process satellite imagery and telemetry data using advanced computer vision models."
    },
    {
      icon: <Cpu className="w-8 h-8 text-neon-cyan" />,
      title: "Autonomous Navigation",
      description: "Develop AI algorithms for spacecraft trajectory optimization and collision avoidance."
    },
    {
      icon: <Rocket className="w-8 h-8 text-neon-cyan" />,
      title: "Deep Space Comms",
      description: "Optimize signal processing and predictive maintenance for deep space networks."
    },
    {
      icon: <Zap className="w-8 h-8 text-neon-cyan" />,
      title: "Resource Management",
      description: "AI-driven allocation of power and life support systems for long-duration missions."
    }
  ];

  return (
    <section id="features" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc] mb-4"
          >
            MISSION <span className="text-neon-cyan">PARAMETERS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Access the control panel. These are the core focus areas where your AI solutions will make an impact.
          </motion.p>
        </div>

        {/* Mock Dashboard UI */}
        <div className="glass-panel rounded-none p-6 md:p-8 relative overflow-hidden">
          {/* Dashboard Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-none bg-red-500" />
              <div className="w-3 h-3 rounded-none bg-yellow-500" />
              <div className="w-3 h-3 rounded-none bg-green-500" />
            </div>
            <div className="font-mono text-xs text-neon-cyan/70 tracking-widest">
              SYS.CTRL.V1.0
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="cursor-target glass-panel glass-panel-hover rounded-none p-6 group cursor-pointer hover:-translate-y-2 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(215,227,252,0.15)] hover:z-10 hover:border-white/20"
              >
                <div className="w-16 h-16 rounded-none bg-neon-cyan/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-neon-cyan/20 group-hover:border-neon-cyan/50">
                  {feature.icon}
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-[#d7e3fc] group-hover:text-neon-cyan transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
