'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Props { percentage: number; color?: string; label?: string; size?: number; }

export default function ProgressDonut({ percentage, color = '#7C3AED', label = 'Overall Progress', size = 160 }: Props) {
  const data = [{ value: percentage }, { value: 100 - percentage }];
  const COLORS = [color, '#EDE9FE'];
  return (
    <div className="flex flex-col items-center justify-center">
      <div style={{ width: size, height: size }} className="relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius="65%" outerRadius="85%" dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold font-poppins text-[#1E293B]">{percentage}%</span>
          <span className="text-[10px] text-[#64748B] text-center leading-tight mt-0.5">{label}</span>
        </div>
      </div>
    </div>
  );
}
