'use client';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import ProgressDonut from '../progress/ProgressDonut';
import { weeklyProgressData } from '@/lib/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-lg border border-gray-100">
        <p className="text-xs text-[#64748B] mb-1">{label}</p>
        <p className="font-bold text-[#7C3AED] font-poppins">
          Score: {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

export default function ProgressOverview() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-sm p-5 w-full"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-poppins font-semibold text-lg text-[#1E293B]">Your Progress Overview</h3>
        <select className="bg-gray-50 border-none text-xs text-[#64748B] rounded-lg px-2 py-1.5 font-medium outline-none focus:ring-2 focus:ring-[#7C3AED]/20">
          <option>This Week</option>
          <option>This Month</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
        <div className="flex justify-center md:justify-start">
          <ProgressDonut percentage={72} label="Overall Progress" size={140} />
        </div>
        
        <div className="w-full h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyProgressData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 11, fill: '#64748B' }} 
                axisLine={false} 
                tickLine={false}
                dy={10}
              />
              <YAxis 
                domain={[0, 100]} 
                tickFormatter={(v) => `${v}%`} 
                tick={{ fontSize: 11, fill: '#64748B' }} 
                axisLine={false} 
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#F8FAFC', strokeWidth: 2 }} />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#7C3AED" 
                strokeWidth={3} 
                dot={{ fill: '#7C3AED', r: 4, strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6, fill: '#7C3AED', stroke: '#fff', strokeWidth: 2 }} 
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
