import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#0D1117] to-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Get In <span className="text-cyan-400">Touch</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interested in collaborating on AI projects or hiring for a role? I'm always open to discussing new opportunities in Generative AI and Engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-8">
             <div className="grid grid-cols-2 gap-6">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-6 bg-[#161B22] border border-white/5 rounded-2xl hover:border-cyan-500/50 hover:bg-[#161B22]/80 transition-all group flex flex-col items-center justify-center gap-3">
                    <Github className="text-gray-400 group-hover:text-white transition-colors" size={32} />
                    <span className="text-gray-300 font-medium">GitHub</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-6 bg-[#161B22] border border-white/5 rounded-2xl hover:border-blue-500/50 hover:bg-[#161B22]/80 transition-all group flex flex-col items-center justify-center gap-3">
                    <Linkedin className="text-gray-400 group-hover:text-blue-400 transition-colors" size={32} />
                    <span className="text-gray-300 font-medium">LinkedIn</span>
                </a>
                <a href="mailto:nsridarshan@gmail.com" className="p-6 bg-[#161B22] border border-white/5 rounded-2xl hover:border-red-500/50 hover:bg-[#161B22]/80 transition-all group flex flex-col items-center justify-center gap-3">
                    <Mail className="text-gray-400 group-hover:text-red-400 transition-colors" size={32} />
                    <span className="text-gray-300 font-medium">Email</span>
                </a>
                <a href="https://drive.google.com/file/d/1yFdhYiuw36mp4a74DI8gmVRKPHeeEvYf/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="p-6 bg-[#161B22] border border-white/5 rounded-2xl hover:border-green-500/50 hover:bg-[#161B22]/80 transition-all group flex flex-col items-center justify-center gap-3">
                    <FileText className="text-gray-400 group-hover:text-green-400 transition-colors" size={32} />
                    <span className="text-gray-300 font-medium">Resume</span>
                </a>
             </div>
          </div>

          {/* Form */}
          <div className="bg-[#161B22]/50 backdrop-blur-md p-8 rounded-2xl border border-white/5">
            <form className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                    <input type="text" id="name" className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Your Name" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                    <input type="email" id="email" className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                    <textarea id="message" rows={4} className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Let's build something amazing..."></textarea>
                </div>
                <button type="button" className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    <Send size={18} /> Send Message
                </button>
            </form>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-500 text-sm">
                © 2025 Sri Darshan Neethipudi. Built with React, Tailwind & Framer Motion.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;