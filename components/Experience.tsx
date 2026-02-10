import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, BookOpen } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#0D1117] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Experience & <span className="text-purple-500">Education</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mx-auto"></div>
        </motion.div>

        <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-12">
          
          {/* Work Item */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-3 top-0 p-1.5 bg-[#0D1117] rounded-full border border-cyan-500">
                <Briefcase size={16} className="text-cyan-400" />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">Junior Software Engineer (AI/ML) <span className="text-cyan-400 text-base font-medium block sm:inline sm:ml-2">@ Hanyaa Auto Technologies</span></h3>
                <span className="text-sm font-mono text-cyan-400 px-2 py-1 bg-cyan-900/20 rounded mt-1 sm:mt-0 flex items-center gap-2 w-fit">
                    <Calendar size={12} /> Present
                </span>
            </div>
            
            <div className="bg-[#161B22] p-6 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all">
                <ul className="space-y-4">
                    {[
                        "Spearheaded the development of a proprietary Text-to-Video generation engine, integrating state-of-the-art Diffusion models with custom ControlNet adapters to achieve high temporal consistency.",
                        "Designed and implemented robust MLOps and CI/CD pipelines, automating model training, evaluation, and deployment workflows using Docker, GitHub Actions, and cloud GPU infrastructure.",
                        "Engineered a scalable Video Editing AI Agent leveraging Large Language Models (LLMs) to interpret natural language instructions for complex video manipulation tasks like object removal, inpainting, and scene extending.",
                        "Optimized inference latency for generative models by 60% through TensorRT acceleration and dynamic batching, enabling real-time interactive user experiences.",
                        "Developed high-throughput FastAPI microservices to serve ML models, implementing asynchronous task queues with Redis and Celery for efficient resource management under heavy load.",
                        "Collaborated on data-centric AI strategies, building automated data curation pipelines for fine-tuning Multi-LoRA adapters, significantly improving style transfer quality for specific artistic domains."
                    ].map((item, i) => (
                        <li key={i} className="flex items-start text-gray-300">
                            <span className="mr-2 text-cyan-500 mt-1 min-w-[12px]">▹</span>
                            <span className="text-sm leading-relaxed text-justify">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </motion.div>

          {/* Education: B.Tech */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-3 top-0 p-1.5 bg-[#0D1117] rounded-full border border-purple-500">
                <GraduationCap size={16} className="text-purple-400" />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">NIT Warangal</h3>
                <span className="text-sm font-mono text-purple-400 px-2 py-1 bg-purple-900/20 rounded mt-1 sm:mt-0 flex items-center gap-2 w-fit">
                    <Calendar size={12} /> 2021 - 2025
                </span>
            </div>
            
            <div className="bg-[#161B22] p-6 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all">
                <p className="text-gray-300 font-medium">B.Tech in Electronics and Communication Engineering</p>
                <p className="text-gray-400 text-sm mt-2">
                    Focused on Computer Vision, Embedded Systems, and Signal Processing.
                    Active member of Robotics Club and AI Research Group.
                </p>
            </div>
          </motion.div>

          {/* Education: Intermediate */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-3 top-0 p-1.5 bg-[#0D1117] rounded-full border border-pink-500">
                <BookOpen size={16} className="text-pink-400" />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">Sri Chaitanya Junior College</h3>
                <span className="text-sm font-mono text-pink-400 px-2 py-1 bg-pink-900/20 rounded mt-1 sm:mt-0 flex items-center gap-2 w-fit">
                    <Calendar size={12} /> 2021
                </span>
            </div>
            
            <div className="bg-[#161B22] p-6 rounded-xl border border-white/5 hover:border-pink-500/30 transition-all">
                <p className="text-gray-300 font-medium">Intermediate (Class XII)</p>
                <p className="text-gray-400 text-sm mt-2">
                    Major in Mathematics, Physics, and Chemistry (MPC). Achieved academic excellence with focus on core sciences.
                </p>
            </div>
          </motion.div>

          {/* Education: SSC */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-3 top-0 p-1.5 bg-[#0D1117] rounded-full border border-blue-500">
                <BookOpen size={16} className="text-blue-400" />
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">MNR High School</h3>
                <span className="text-sm font-mono text-blue-400 px-2 py-1 bg-blue-900/20 rounded mt-1 sm:mt-0 flex items-center gap-2 w-fit">
                    <Calendar size={12} /> 2019
                </span>
            </div>
            
            <div className="bg-[#161B22] p-6 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all">
                <p className="text-gray-300 font-medium">SSC (Class X)</p>
                <p className="text-gray-400 text-sm mt-2">
                    Completed Secondary School Certificate with distinction.
                </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;