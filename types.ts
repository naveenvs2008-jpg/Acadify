export interface Assignment {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: 'pending' | 'completed' | 'overdue';
  progress: number; // 0 to 100
}

export interface AttendanceRecord {
  course: string;
  attended: number;
  total: number;
}

export interface ChartData {
  name: string;
  value: number;
  fill?: string;
}

export enum TabView {
  DASHBOARD = 'DASHBOARD',
  ASSIGNMENTS = 'ASSIGNMENTS',
  AI_ASSISTANT = 'AI_ASSISTANT'
}
