import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Cpu, Server } from 'lucide-react';

const StatCard = ({ icon: Icon, value, label }: { icon: any, value: string, label: string }) => (
  <div className="bg-[#161B22]/80 backdrop-blur-sm border border-white/5 p-6 rounded-xl flex flex-col items-center justify-center hover:border-cyan-500/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] group">
    <Icon className="text-gray-400 group-hover:text-cyan-400 mb-2 transition-colors" size={32} />
    <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
    <p className="text-sm text-gray-400 text-center">{label}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0D1117] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">About <span className="text-cyan-400">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-[#161B22]/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 p-32 bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none"></div>
                
                <h3 className="text-2xl font-bold text-white mb-6">Gen AI & Machine Learning</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                    Software Engineer experienced in Generative AI, MLOps, and backend systems. I bridge the gap between model research and production by implementing robust <span className="text-cyan-400">ML-style CI/CD pipelines</span> and scalable inference architectures.
                </p>
                <p className="text-gray-300 leading-relaxed">
                    My expertise lies in building production-ready <span className="text-purple-400">GenAI + CV solutions</span>, optimizing large diffusion models, and orchestrating containerized environments for seamless deployment. I am passionate about creating intelligent systems that are not only powerful but also reliable and maintainable through rigorous DevOps practices.
                </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <StatCard icon={Brain} value="3+" label="AI Projects" />
            <StatCard icon={Server} value="DevOps" label="ML Pipelines" />
            <StatCard icon={Cpu} value="LLM" label="Deployment" />
            <StatCard icon={Code} value="100%" label="Commitment" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;