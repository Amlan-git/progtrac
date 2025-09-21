'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { 
  GrowthTrackerState, 
  GrowthTrackerAction, 
  Task, 
  ProgressEntry, 
  UIState,
  CalendarConfig 
} from '@/types';

// Storage keys for localStorage
const TASKS_STORAGE_KEY = 'growth-tracker-tasks';
const PROGRESS_STORAGE_KEY = 'growth-tracker-progress';
const THEME_STORAGE_KEY = 'growth-tracker-theme';

// Initial state - use static dates to avoid hydration issues
const getInitialDate = () => {
  if (typeof window === 'undefined') {
    // Server-side: use a fixed date to ensure consistency
    return new Date('2024-01-01');
  }
  return new Date();
};

const initialState: GrowthTrackerState = {
  tasks: [],
  progress: [],
  calendar: {
    currentMonth: getInitialDate(),
    selectedDate: getInitialDate(),
    viewMode: 'week'
  },
  ui: {
    isTaskModalOpen: false,
    isSettingsModalOpen: false,
    selectedTask: null,
    editingTask: null,
    theme: 'dark' // Always start with dark theme to avoid hydration issues
  }
};

// Reducer function
const growthTrackerReducer = (state: GrowthTrackerState, action: GrowthTrackerAction): GrowthTrackerState => {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTasks = [...state.tasks, action.payload];
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(newTasks));
      }
      return { ...state, tasks: newTasks };
    }

    case 'UPDATE_TASK': {
      const updatedTasks = state.tasks.map(task => 
        task.id === action.payload.id ? action.payload : task
      );
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(updatedTasks));
      }
      return { ...state, tasks: updatedTasks };
    }

    case 'DELETE_TASK': {
      const filteredTasks = state.tasks.filter(task => task.id !== action.payload);
      const filteredProgress = state.progress.filter(entry => entry.taskId !== action.payload);
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(filteredTasks));
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(filteredProgress));
      }
      return { 
        ...state, 
        tasks: filteredTasks, 
        progress: filteredProgress 
      };
    }

    case 'SET_PROGRESS': {
      const existingIndex = state.progress.findIndex(
        entry => entry.taskId === action.payload.taskId && entry.date === action.payload.date
      );
      
      let newProgress: ProgressEntry[];
      if (existingIndex >= 0) {
        // Update existing entry
        newProgress = [...state.progress];
        newProgress[existingIndex] = action.payload;
      } else {
        // Add new entry
        newProgress = [...state.progress, action.payload];
      }
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(newProgress));
      }
      
      return { ...state, progress: newProgress };
    }

    case 'SET_CURRENT_MONTH': {
      return {
        ...state,
        calendar: {
          ...state.calendar,
          currentMonth: action.payload
        }
      };
    }

    case 'SET_VIEW_MODE': {
      return {
        ...state,
        calendar: {
          ...state.calendar,
          viewMode: action.payload
        }
      };
    }

    case 'SET_UI_STATE': {
      return {
        ...state,
        ui: {
          ...state.ui,
          ...action.payload
        }
      };
    }

    case 'SET_CALENDAR': {
      return {
        ...state,
        calendar: {
          ...state.calendar,
          ...action.payload
        }
      };
    }

    case 'LOAD_DATA': {
      if (typeof window === 'undefined') return state;
      
      try {
        const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
        const savedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        
        const tasks = savedTasks ? JSON.parse(savedTasks).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        })) : [];
        
        const progress = savedProgress ? JSON.parse(savedProgress) : [];
        const theme = savedTheme ? JSON.parse(savedTheme) : 'dark';
        
        return {
          ...state,
          tasks,
          progress,
          ui: {
            ...state.ui,
            theme
          }
        };
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
        return state;
      }
    }

    case 'CLEAR_DATA': {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(TASKS_STORAGE_KEY);
        localStorage.removeItem(PROGRESS_STORAGE_KEY);
        localStorage.removeItem(THEME_STORAGE_KEY);
      }
      return initialState;
    }

    default:
      return state;
  }
};

// Context creation
const GrowthTrackerContext = createContext<{
  state: GrowthTrackerState;
  dispatch: React.Dispatch<GrowthTrackerAction>;
} | null>(null);

// Provider component
export const GrowthTrackerProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(growthTrackerReducer, initialState);

  // Load data on mount and update dates after hydration
  useEffect(() => {
    dispatch({ type: 'LOAD_DATA' });
    
    // Update dates to current date after hydration
    const now = new Date();
    dispatch({ 
      type: 'SET_CALENDAR', 
      payload: { 
        currentMonth: now, 
        selectedDate: now 
      } 
    });
  }, []);

  // Load theme from localStorage after hydration
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        const theme = JSON.parse(savedTheme);
        if (theme !== state.ui.theme) {
          dispatch({ type: 'SET_UI_STATE', payload: { theme } });
        }
      }
    } catch (error) {
      console.error('Error loading theme from localStorage:', error);
    }
  }, []);

  // Save theme changes to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state.ui.theme));
    }
  }, [state.ui.theme]);


  return (
    <GrowthTrackerContext.Provider value={{ state, dispatch }}>
      {children}
    </GrowthTrackerContext.Provider>
  );
};

// Custom hook to use the context
export const useGrowthTracker = () => {
  const context = useContext(GrowthTrackerContext);
  if (!context) {
    throw new Error('useGrowthTracker must be used within a GrowthTrackerProvider');
  }
  return context;
};

// Helper functions for common operations
export const useGrowthTrackerActions = () => {
  const { dispatch } = useGrowthTracker();

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const updateTask = (task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  };

  const deleteTask = (taskId: string) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  };

  const setProgress = (taskId: string, date: string, intensity: 0 | 1 | 2 | 3 | 4) => {
    const progressEntry: ProgressEntry = {
      taskId,
      date,
      intensity
    };
    dispatch({ type: 'SET_PROGRESS', payload: progressEntry });
  };

  const setCurrentMonth = (date: Date) => {
    dispatch({ type: 'SET_CURRENT_MONTH', payload: date });
  };

  const setViewMode = (viewMode: 'week' | 'month') => {
    dispatch({ type: 'SET_VIEW_MODE', payload: viewMode });
  };

  const setUIState = (uiState: Partial<UIState>) => {
    dispatch({ type: 'SET_UI_STATE', payload: uiState });
  };

  const clearAllData = () => {
    dispatch({ type: 'CLEAR_DATA' });
  };

  return {
    addTask,
    updateTask,
    deleteTask,
    setProgress,
    setCurrentMonth,
    setViewMode,
    setUIState,
    clearAllData
  };
};
