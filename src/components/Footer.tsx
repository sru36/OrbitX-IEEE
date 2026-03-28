import { Rocket, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-transparent backdrop-blur-lg pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-none bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/30">
                <Rocket className="w-4 h-4 text-neon-cyan" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-[#d7e3fc]">
                ORBIT<span className="text-neon-cyan">X</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Open Innovation for AI in Space Tech. Organized by IEEE CS Society of MITS Gwalior.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-[#d7e3fc] mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="cursor-target text-gray-400 hover:text-neon-cyan transition-colors">About</a></li>
              <li><a href="#timeline" className="cursor-target text-gray-400 hover:text-neon-cyan transition-colors">Timeline</a></li>
              <li><a href="#prizes" className="cursor-target text-gray-400 hover:text-neon-cyan transition-colors">Prizes</a></li>
              <li><a href="#faq" className="cursor-target text-gray-400 hover:text-neon-cyan transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#d7e3fc] mb-4 uppercase tracking-wider text-sm">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="cursor-target w-10 h-10 rounded-none glass-panel flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="cursor-target w-10 h-10 rounded-none glass-panel flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="cursor-target w-10 h-10 rounded-none glass-panel flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="cursor-target w-10 h-10 rounded-none glass-panel flex items-center justify-center text-gray-400 hover:text-neon-cyan hover:border-neon-cyan/50 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} IEEE CS Society MITS Gwalior. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="cursor-target hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="cursor-target hover:text-gray-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
