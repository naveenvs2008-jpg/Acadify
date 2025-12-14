import React, { useMemo } from 'react';
import { Assignment, ChartData } from '../types';
import { DonutChart } from './DonutChart';
import { CheckCircle, Circle, Clock } from 'lucide-react';

interface AssignmentSectionProps {
  assignments: Assignment[];
  onToggleStatus: (id: string) => void;
}

export const AssignmentSection: React.FC<AssignmentSectionProps> = ({ assignments, onToggleStatus }) => {
  const stats = useMemo(() => {
    const completed = assignments.filter(a => a.status === 'completed').length;
    const total = assignments.length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { completed, total, percentage };
  }, [assignments]);

  const chartData: ChartData[] = [
    { name: 'Completed', value: stats.completed, fill: '#10b981' }, // Emerald
    { name: 'Pending', value: stats.total - stats.completed, fill: '#334155' } // Slate-700
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-400" />
          Current Assignments
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Chart Column */}
        <div className="flex flex-col items-center justify-center bg-slate-900/50 rounded-xl p-4">
          <DonutChart 
            data={chartData} 
            centerLabel={`${stats.percentage}%`} 
            centerSubLabel="Complete" 
            size={180}
          />
          <p className="mt-4 text-sm text-slate-400 text-center">
            {stats.completed} of {stats.total} tasks finished
          </p>
        </div>

        {/* List Column */}
        <div className="md:col-span-2 space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {assignments.map(assignment => (
            <div 
              key={assignment.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                assignment.status === 'completed' 
                  ? 'bg-slate-900/30 border-slate-800 opacity-60' 
                  : 'bg-slate-800 border-slate-700 hover:border-indigo-500/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => onToggleStatus(assignment.id)}
                  className={`p-1 rounded-full transition-colors ${
                    assignment.status === 'completed' ? 'text-emerald-500' : 'text-slate-500 hover:text-indigo-400'
                  }`}
                >
                  {assignment.status === 'completed' ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div>
                  <h3 className={`font-medium ${assignment.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {assignment.title}
                  </h3>
                  <p className="text-xs text-slate-400">{assignment.course} • Due: {assignment.dueDate}</p>
                </div>
              </div>
              <div className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-slate-400 border border-slate-800">
                {assignment.progress}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
