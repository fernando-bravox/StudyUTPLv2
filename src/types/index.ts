export type User = {
  id: string;
  name: string;
  email: string;
  career: string;
  semester: string;
  profilePicture?: string;
};

export type Priority = 'Alta' | 'Media' | 'Baja';
export type Status = 'Pendiente' | 'En progreso' | 'Completada';

export type Task = {
  id: string;
  name: string;
  subject: string;
  description: string;
  date: Date;
  time: string;
  priority: Priority;
  estimatedTime: string;
  color: string;
  status: Status;
};

export type Event = {
  id: string;
  title: string;
  type: 'Tarea' | 'Examen' | 'Presentación' | 'Recordatorio';
  date: Date;
  time: string;
  subject: string;
};

export type Reminder = {
  id: string;
  message: string;
  date: Date;
  active: boolean;
};

export type Recommendation = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type Stats = {
  completedTasks: number;
  pendingTasks: number;
  weeklyProductivity: number[];
  studyTime: number;
  completionRate: number;
};
