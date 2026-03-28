import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: "Who can participate?",
      a: "The hackathon is open to all university students across India who are passionate about AI and Space Technology. You can participate individually or in teams of up to 4 members."
    },
    {
      q: "Is there any registration fee?",
      a: "No, registration for the OrbitX Hackathon is completely free of charge."
    },
    {
      q: "Do I need prior experience in Space Tech?",
      a: "While prior knowledge is helpful, it's not mandatory. We are looking for innovative applications of AI. Mentors will be available to guide you on the space-specific aspects."
    },
    {
      q: "Will the hackathon be online or offline?",
      a: "The entire hackathon, including the Grand Finale, will be conducted virtually."
    },
    {
      q: "What is the team size limit?",
      a: "You can form a team of minimum 1 and maximum 4 members."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-[#d7e3fc] mb-4"
          >
            DATA <span className="text-neon-cyan">LOGS</span> (FAQ)
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-none overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="cursor-target w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-medium text-lg text-[#d7e3fc]">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-neon-cyan transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-4 text-gray-400">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
