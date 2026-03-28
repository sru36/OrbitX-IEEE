import { motion } from 'motion/react';
import { Trophy, Medal, Award } from 'lucide-react';
import TiltedCard from './TiltedCard';

const prizes = [
  {
    title: "2nd Runner Up",
    amount: "₹15,000",
    icon: Award,
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
    borderColor: "border-orange-400/30",
    delay: 0.2
  },
  {
    title: "Winner",
    amount: "₹50,000",
    icon: Trophy,
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
    borderColor: "border-yellow-400/50",
    delay: 0,
    featured: true
  },
  {
    title: "1st Runner Up",
    amount: "₹25,000",
    icon: Medal,
    color: "text-gray-300",
    bgColor: "bg-gray-300/10",
    borderColor: "border-gray-300/30",
    delay: 0.4
  }
];

export default function Prizes() {
  return (
    <section id="prizes" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc] mb-4"
          >
            BOUNTY <span className="text-neon-cyan">REWARDS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Compete for massive cash prizes, exclusive internships, and the glory of being the ultimate space tech innovator.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto">
          {prizes.map((prize, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: prize.delay, duration: 0.5 }}
              className={`w-full ${prize.featured ? 'md:-translate-y-8' : ''}`}
            >
              <TiltedCard className="w-full h-full">
                <div className={`glass-panel cursor-target rounded-[24px] p-8 text-center relative overflow-hidden group w-full h-full transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(215,227,252,0.15)] hover:z-10 hover:border-white/20 ${
                  prize.featured ? 'border-neon-cyan/50 shadow-[0_0_30px_rgba(215,227,252,0.2)]' : ''
                }`}>
                  <div className={`absolute top-0 left-0 w-full h-1 ${prize.bgColor} group-hover:h-full transition-all duration-500 -z-10`} />
                  
                  <div className={`w-20 h-20 mx-auto rounded-none ${prize.bgColor} flex items-center justify-center mb-6 border ${prize.borderColor} group-hover:scale-110 transition-transform duration-300`}>
                    <prize.icon className={`w-10 h-10 ${prize.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#d7e3fc] mb-2">{prize.title}</h3>
                  <div className={`text-4xl font-bold ${prize.color} mb-4`}>{prize.amount}</div>
                  
                  <ul className="space-y-3 text-gray-400 text-sm">
                    <li>Cash Prize</li>
                    <li>Certificate of Achievement</li>
                    <li>Swag Kit</li>
                    {prize.featured && <li className="text-neon-cyan font-medium">Direct Internship Interview</li>}
                  </ul>
                </div>
              </TiltedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
