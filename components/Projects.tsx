import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers, Video, Cpu, Activity, Layout } from 'lucide-react';

const projects = [
  {
    title: "AI Text-to-Video System",
    description: "Pipeline using 14B+ parameter diffusion models with LoRA fine-tuning for multi-character control. Optimized for GPU inference.",
    tags: ["Diffusion Models", "LoRA", "GPU Optimization", "CI/CD"],
    icon: Video,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "AI Video Editor",
    description: "LLM-based system performing instruction-based editing, object detection, segmentation, and generative inpainting.",
    tags: ["LLM", "Inpainting", "Computer Vision", "Multi-agent"],
    icon: Layers,
    color: "from-cyan-500 to-blue-500"
  },
  {
    title: "Embedded Vision Logo Classifier",
    description: "CNN model achieving 99.2% accuracy deployed on Arduino using TensorFlow Lite Micro & Edge Impulse.",
    tags: ["TensorFlow", "Edge AI", "Embedded Systems", "CNN"],
    icon: Cpu,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Q-Learning Cabs Optimization",
    description: "Reinforcement learning environment for optimizing taxi routes using Q-learning algorithms.",
    tags: ["Reinforcement Learning", "Python", "Algorithms"],
    icon: Activity,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Full Stack Movie Review Platform",
    description: "A complete web application with React frontend, MongoDB backend, and JWT-based authentication.",
    tags: ["React.js", "MongoDB", "Full Stack", "JWT"],
    icon: Layout,
    color: "from-yellow-400 to-orange-500"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-[#0D1117]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Featured <span className="text-cyan-400">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-[#161B22] rounded-xl overflow-hidden border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-900/20"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors`}>
                    <project.icon className="text-gray-300 group-hover:text-white" size={24} />
                  </div>
                  <div className="flex gap-2">
                    <button className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></button>
                    <button className="text-gray-500 hover:text-cyan-400 transition-colors"><ExternalLink size={20} /></button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2 py-1 rounded bg-[#0D1117] text-gray-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
