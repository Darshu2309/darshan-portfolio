import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const radarData = [
    { subject: 'Python', A: 95, fullMark: 100 },
    { subject: 'FastAPI', A: 90, fullMark: 100 },
    { subject: 'MLOps', A: 85, fullMark: 100 },
    { subject: 'Comp Vision', A: 85, fullMark: 100 },
    { subject: 'Gen AI', A: 90, fullMark: 100 },
    { subject: 'Docker/CI', A: 80, fullMark: 100 },
  ];

  const barData = [
    { name: 'Generative AI', level: 90 },
    { name: 'ML CI/CD', level: 85 },
    { name: 'Microservices', level: 80 },
    { name: 'ML Deployment', level: 85 },
    { name: 'Backend APIs', level: 90 },
  ];

  const techStack = [
    "Python", "PyTorch", "TensorFlow", "FastAPI", "Docker", "Kubernetes", "GitHub Actions", "MLOps", "Linux", "REST APIs", "React", "SQL"
  ];

  return (
    <section id="skills" className="py-24 bg-[#0D1117] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Technical <span className="text-purple-500">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Radar Chart */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-[#161B22]/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center"
          >
            <h3 className="text-xl font-semibold text-gray-200 mb-6">Core Competencies</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#374151" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skill Level"
                    dataKey="A"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="#8b5cf6"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-[#161B22]/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center"
          >
            <h3 className="text-xl font-semibold text-gray-200 mb-6">AI Specializations</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" width={120} tick={{ fill: '#D1D5DB', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar dataKey="level" barSize={20} radius={[0, 4, 4, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="url(#colorGradient)" />
                    ))}
                  </Bar>
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-3 justify-center">
            {techStack.map((tech, index) => (
                <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 rounded-full bg-[#1F2937] text-gray-300 border border-gray-700 hover:border-cyan-500 hover:text-cyan-400 transition-colors text-sm font-medium"
                >
                    {tech}
                </motion.span>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
