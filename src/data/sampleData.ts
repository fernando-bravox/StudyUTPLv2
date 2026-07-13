import { Task, Event, Reminder, Recommendation, Stats } from '../types';

export const sampleTasks: Task[] = [
  {
    id: '1',
    name: 'Investigación sobre IA',
    subject: 'Inteligencia Artificial',
    description: 'Realizar investigación sobre redes neuronales',
    date: new Date(Date.now() + 86400000),
    time: '18:00',
    priority: 'Alta',
    estimatedTime: '3h',
    color: '#E74C3C',
    status: 'Pendiente',
  },
  {
    id: '2',
    name: 'Ejercicios de Cálculo',
    subject: 'Cálculo Diferencial',
    description: 'Resolver problemas de derivadas',
    date: new Date(Date.now() + 172800000),
    time: '15:00',
    priority: 'Media',
    estimatedTime: '2h',
    color: '#F39C12',
    status: 'En progreso',
  },
  {
    id: '3',
    name: 'Presentación de Proyecto',
    subject: 'Proyecto Integrador',
    description: 'Preparar slides para la presentación',
    date: new Date(Date.now() + 432000000),
    time: '10:00',
    priority: 'Alta',
    estimatedTime: '4h',
    color: '#3498DB',
    status: 'Pendiente',
  },
  {
    id: '4',
    name: 'Resumen Capítulo 5',
    subject: 'Psicología',
    description: 'Hacer resumen del capítulo sobre memoria',
    date: new Date(Date.now() - 86400000),
    time: '17:00',
    priority: 'Baja',
    estimatedTime: '1h',
    color: '#2ECC71',
    status: 'Completada',
  },
];

export const sampleEvents: Event[] = [
  {
    id: '1',
    title: 'Examen de Matemáticas',
    type: 'Examen',
    date: new Date(Date.now() + 172800000),
    time: '09:00',
    subject: 'Cálculo Diferencial',
  },
  {
    id: '2',
    title: 'Entrega Proyecto',
    type: 'Tarea',
    date: new Date(Date.now() + 259200000),
    time: '14:00',
    subject: 'Proyecto Integrador',
  },
];

export const sampleReminders: Reminder[] = [
  {
    id: '1',
    message: 'Examen de Matemáticas mañana',
    date: new Date(Date.now() + 86400000),
    active: true,
  },
  {
    id: '2',
    message: 'Entrega del proyecto en dos días',
    date: new Date(Date.now() + 172800000),
    active: true,
  },
  {
    id: '3',
    message: 'Estudiar Programación hoy',
    date: new Date(),
    active: false,
  },
];

export const sampleRecommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Técnica Pomodoro',
    description: 'Estudia 25 minutos, descansa 5. Repite 4 veces y descansa 15-30 minutos.',
    icon: '⏱️',
  },
  {
    id: '2',
    title: 'Descansar cada 50 minutos',
    description: 'Tu cerebro necesita descansos para retener información.',
    icon: '😴',
  },
  {
    id: '3',
    title: 'Prioriza tareas importantes',
    description: 'Usa la matriz de Eisenhower para organizar tu trabajo.',
    icon: '📋',
  },
  {
    id: '4',
    title: 'Evita dejar para último',
    description: 'Comienza tus tareas con anticipación para reducir el estrés.',
    icon: '🏃',
  },
  {
    id: '5',
    title: 'Organiza tu semana los domingos',
    description: 'Planifica tus actividades para la semana el día anterior.',
    icon: '📅',
  },
  {
    id: '6',
    title: 'Mantén horarios de estudio',
    description: 'Establece horarios fijos y síguelos consistentemente.',
    icon: '⏰',
  },
];

export const sampleStats: Stats = {
  completedTasks: 12,
  pendingTasks: 8,
  weeklyProductivity: [2, 3, 1, 4, 2, 3, 1],
  studyTime: 24,
  completionRate: 60,
};

export const motivationalQuotes = [
  'El éxito es la suma de pequeños esfuerzos repetidos día tras día.',
  'No te rindas, el comienzo es siempre lo más difícil.',
  'Cada día es una nueva oportunidad para cambiar tu vida.',
  'La educación es el arma más poderosa que puedes usar para cambiar el mundo.',
  'El conocimiento es poder.',
  'El esfuerzo de hoy es el éxito de mañana.',
];
