import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

interface TaskActions {
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => void;
  deleteTask: (id: string) => void;
  setTasks: (tasks: Task[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

type TaskStore = TaskState & TaskActions;

export const useTaskStore = create<TaskStore>()(
  devtools(
    persist(
      (set) => ({
        // State
        tasks: [],
        isLoading: false,
        error: null,

        // Actions
        addTask: (taskData) =>
          set(
            (state) => ({
              tasks: [
                ...state.tasks,
                {
                  ...taskData,
                  id: crypto.randomUUID(),
                  createdAt: new Date(),
                  updatedAt: new Date(),
                },
              ],
            }),
            false,
            'addTask'
          ),

        updateTask: (id, updates) =>
          set(
            (state) => ({
              tasks: state.tasks.map((task) =>
                task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task
              ),
            }),
            false,
            'updateTask'
          ),

        deleteTask: (id) =>
          set(
            (state) => ({
              tasks: state.tasks.filter((task) => task.id !== id),
            }),
            false,
            'deleteTask'
          ),

        setTasks: (tasks) => set({ tasks }, false, 'setTasks'),

        setLoading: (isLoading) => set({ isLoading }, false, 'setLoading'),

        setError: (error) => set({ error }, false, 'setError'),
      }),
      {
        name: 'tasksmartly-tasks',
      }
    ),
    { name: 'TaskStore' }
  )
);
