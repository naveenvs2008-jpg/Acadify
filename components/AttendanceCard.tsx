import React from 'react';
import { DonutChart } from './DonutChart';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface AttendanceCardProps {
  percentage: number;
}

export const AttendanceCard: React.FC<AttendanceCardProps> = ({ percentage }) => {
  const isLowAttendance = percentage < 75;

  const chartData = [
    { name: 'Attended', value: percentage, fill: isLowAttendance ? '#ef4444' : '#6366f1' }, // Red if low, Indigo if good
    { name: 'Missed', value: 100 - percentage, fill: '#334155' }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700 flex flex-col items-center relative overflow-hidden">
       {/* Background Glow for Low Attendance */}
       {isLowAttendance && (
        <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />
      )}

      <h3 className="text-lg font-semibold text-slate-200 mb-4 self-start w-full flex justify-between">
        <span>Overall Attendance</span>
        {isLowAttendance ? (
          <AlertTriangle className="w-5 h-5 text-red-500" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
        )}
      </h3>

      <div className="mb-4">
        <DonutChart 
          data={chartData} 
          centerLabel={`${percentage}%`} 
          centerSubLabel="Present"
          size={200}
        />
      </div>

      <div className={`w-full p-3 rounded-lg flex items-start gap-3 border ${
        isLowAttendance 
          ? 'bg-red-900/20 border-red-500/30 text-red-200' 
          : 'bg-emerald-900/20 border-emerald-500/30 text-emerald-200'
      }`}>
        <div className="shrink-0 mt-0.5">
          {isLowAttendance ? <AlertTriangle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
        </div>
        <div>
          <p className="text-sm font-medium">
            {isLowAttendance 
              ? "Warning: Attendance Below 75%" 
              : "You are on track!"}
          </p>
          <p className="text-xs opacity-80 mt-1">
            {isLowAttendance 
              ? "You need to attend more classes to meet the minimum requirement of 75%." 
              : "Keep up the good work. Maintaining high attendance ensures eligibility for exams."}
          </p>
        </div>
      </div>
    </div>
  );
};
