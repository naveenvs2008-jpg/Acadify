import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartData } from '../types';

interface DonutChartProps {
  data: ChartData[];
  centerLabel?: string;
  centerSubLabel?: string;
  colors?: string[];
  size?: number;
}

export const DonutChart: React.FC<DonutChartProps> = ({ 
  data, 
  centerLabel, 
  centerSubLabel,
  colors = ['#6366f1', '#1e293b'], // Indigo-500, Slate-800
  size = 200
}) => {
  return (
    <div className="relative flex items-center justify-center" style={{ height: size, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="90%"
            startAngle={90}
            endAngle={-270}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill || colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
          />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-bold text-white">{centerLabel}</span>
        {centerSubLabel && <span className="text-xs text-slate-400 uppercase tracking-wider">{centerSubLabel}</span>}
      </div>
    </div>
  );
};
