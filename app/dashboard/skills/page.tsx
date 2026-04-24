'use client';
import { motion } from 'framer-motion';
import { mockSkills } from '@/lib/mockData';
import CircularProgress from '@/components/shared/CircularProgress';
import { getLevelColor } from '@/lib/utils';

export default function SkillsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-poppins font-bold text-[#1E293B]">
          Skill Development
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          AI-powered skill recommendations based on your learning patterns
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockSkills.map((skill, i) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-3xl mb-2">{skill.icon}</div>
                <h3 className="font-poppins font-bold text-[#1E293B] text-sm">
                  {skill.name}
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                  {skill.description}
                </p>
              </div>
              <CircularProgress
                percentage={skill.progress}
                size={72}
                strokeWidth={7}
                color={skill.color}
                bgColor={skill.bgColor}
              />
            </div>

            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${getLevelColor(skill.level)}`}
            >
              {skill.level}
            </span>

            <div className="mt-4">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Activities:</p>
              <div className="flex flex-wrap gap-1.5">
                {skill.activities.map((a) => (
                  <span
                    key={a}
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium border border-gray-200 text-[#64748B] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all cursor-pointer"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Career Paths:</p>
              <div className="flex flex-wrap gap-1.5">
                {skill.careerPaths.map((c) => (
                  <span
                    key={c}
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: skill.bgColor, color: skill.color }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <button
              className="mt-4 w-full py-2 rounded-xl text-xs font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: skill.color }}
            >
              {skill.progress > 0 ? 'Continue Learning' : 'Start Learning'}
            </button>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="gradient-hero rounded-2xl p-6 text-white"
      >
        <h2 className="font-poppins font-bold text-xl mb-2">
          🤖 AI Career Recommendation
        </h2>
        <p className="text-sm text-white/80 mb-4">
          Based on Ananya&apos;s strong performance in English (80%) and growing Science
          skills, Tattva recommends exploring:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              icon: '🔬',
              title: 'Science & Research',
              desc: 'Strong analytical skills detected',
            },
            {
              icon: '📝',
              title: 'Writing & Communications',
              desc: 'Excellent English performance',
            },
            {
              icon: '🏥',
              title: 'Medicine & Healthcare',
              desc: 'Science + Communication combo',
            },
          ].map((c) => (
            <div
              key={c.title}
              className="bg-white/20 backdrop-blur-sm rounded-xl p-3 hover:bg-white/30 transition-all cursor-pointer"
            >
              <p className="text-2xl mb-1">{c.icon}</p>
              <p className="font-semibold text-sm">{c.title}</p>
              <p className="text-xs text-white/70 mt-0.5">{c.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
