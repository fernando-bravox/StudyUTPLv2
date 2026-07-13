import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Task, Event, Reminder } from '../types';
import { sampleTasks, sampleEvents, sampleReminders } from '../data/sampleData';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Usuario registrado predefinido
const PRE_REGISTERED_USERS = [
  {
    id: '1',
    name: 'MERINO GARCIA LUCIANA ANAHI',
    email: 'lamerino10@utpl.edu.ec',
    password: '12345678',
    career: 'CIBERSEGURIDAD',
    semester: '8vo Semestre'
  }
];

type AppContextType = {
  user: User | null;
  tasks: Task[];
  events: Event[];
  reminders: Reminder[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>;
  logout: () => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleReminder: (id: string) => void;
  updateUser: (userData: Partial<User>) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [events, setEvents] = useState<Event[]>(sampleEvents);
  const [reminders, setReminders] = useState<Reminder[]>(sampleReminders);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Verificar si es un usuario pre-registrado
      const preRegisteredUser = PRE_REGISTERED_USERS.find(u => u.email === email && u.password === password);
      
      if (preRegisteredUser) {
        const { password, ...userWithoutPassword } = preRegisteredUser;
        setUser(userWithoutPassword);
        await AsyncStorage.setItem('user', JSON.stringify(userWithoutPassword));
        return true;
      }
      
      // Si no, usar el usuario mock como antes
      const mockUser: User = {
        id: '2',
        name: 'Juan Pérez',
        email: email,
        career: 'Ingeniería en Sistemas',
        semester: '6to Semestre',
      };
      setUser(mockUser);
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id'> & { password: string }): Promise<boolean> => {
    try {
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        career: userData.career,
        semester: userData.semester,
      };
      setUser(newUser);
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      return true;
    } catch (error) {
      console.error('Register error:', error);
      return false;
    }
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updatedTask } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, active: !reminder.active } : reminder
    ));
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        tasks,
        events,
        reminders,
        isLoading,
        login,
        register,
        logout,
        addTask,
        updateTask,
        deleteTask,
        toggleReminder,
        updateUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
