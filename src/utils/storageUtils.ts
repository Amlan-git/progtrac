import { Task, ProgressEntry } from '@/types';

// Storage keys
export const TASKS_STORAGE_KEY = 'growth-tracker-tasks';
export const PROGRESS_STORAGE_KEY = 'growth-tracker-progress';
export const THEME_STORAGE_KEY = 'growth-tracker-theme';

/**
 * Save tasks to localStorage
 * @param tasks - Array of tasks to save
 */
export const saveTasks = (tasks: Task[]): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }
};

/**
 * Load tasks from localStorage
 * @returns Array of tasks or empty array if none found
 */
export const loadTasks = (): Task[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const saved = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!saved) return [];
    
    const tasks = JSON.parse(saved);
    // Convert createdAt strings back to Date objects
    return tasks.map((task: any) => ({
      ...task,
      createdAt: new Date(task.createdAt)
    }));
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

/**
 * Save progress entries to localStorage
 * @param progress - Array of progress entries to save
 */
export const saveProgress = (progress: ProgressEntry[]): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Error saving progress to localStorage:', error);
    }
  }
};

/**
 * Load progress entries from localStorage
 * @returns Array of progress entries or empty array if none found
 */
export const loadProgress = (): ProgressEntry[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!saved) return [];
    
    return JSON.parse(saved);
  } catch (error) {
    console.error('Error loading progress from localStorage:', error);
    return [];
  }
};

/**
 * Get progress entry for a specific task and date
 * @param taskId - The task ID
 * @param date - The date string (YYYY-MM-DD)
 * @returns Progress entry or null if not found
 */
export const getProgressForTask = (taskId: string, date: string): ProgressEntry | null => {
  const progress = loadProgress();
  return progress.find(entry => entry.taskId === taskId && entry.date === date) || null;
};

/**
 * Save theme to localStorage
 * @param theme - Theme to save ('light' or 'dark')
 */
export const saveTheme = (theme: 'light' | 'dark'): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
    } catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  }
};

/**
 * Load theme from localStorage
 * @returns Theme ('light' or 'dark') or 'light' as default
 */
export const loadTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (!saved) return 'light';
    
    return JSON.parse(saved);
  } catch (error) {
    console.error('Error loading theme from localStorage:', error);
    return 'light';
  }
};

/**
 * Clear all data from localStorage
 */
export const clearAllData = (): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(TASKS_STORAGE_KEY);
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing data from localStorage:', error);
    }
  }
};

/**
 * Export all data as JSON string
 * @returns JSON string containing all data
 */
export const exportData = (): string => {
  const tasks = loadTasks();
  const progress = loadProgress();
  const theme = loadTheme();
  
  const data = {
    tasks,
    progress,
    theme,
    exportedAt: new Date().toISOString(),
    version: '1.0'
  };
  
  return JSON.stringify(data, null, 2);
};

/**
 * Import data from JSON string
 * @param jsonData - JSON string containing data to import
 * @returns True if import was successful, false otherwise
 */
export const importData = (jsonData: string): boolean => {
  try {
    const data = JSON.parse(jsonData);
    
    // Validate data structure
    if (!data.tasks || !Array.isArray(data.tasks)) {
      throw new Error('Invalid data format: tasks array missing');
    }
    
    if (!data.progress || !Array.isArray(data.progress)) {
      throw new Error('Invalid data format: progress array missing');
    }
    
    // Save imported data
    saveTasks(data.tasks);
    saveProgress(data.progress);
    
    if (data.theme && (data.theme === 'light' || data.theme === 'dark')) {
      saveTheme(data.theme);
    }
    
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};

/**
 * Check if localStorage is available
 * @returns True if localStorage is available, false otherwise
 */
export const isLocalStorageAvailable = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Get storage usage information
 * @returns Object with storage usage details
 */
export const getStorageInfo = (): {
  tasksSize: number;
  progressSize: number;
  themeSize: number;
  totalSize: number;
  available: boolean;
} => {
  if (!isLocalStorageAvailable()) {
    return {
      tasksSize: 0,
      progressSize: 0,
      themeSize: 0,
      totalSize: 0,
      available: false
    };
  }
  
  try {
    const tasks = localStorage.getItem(TASKS_STORAGE_KEY) || '';
    const progress = localStorage.getItem(PROGRESS_STORAGE_KEY) || '';
    const theme = localStorage.getItem(THEME_STORAGE_KEY) || '';
    
    const tasksSize = new Blob([tasks]).size;
    const progressSize = new Blob([progress]).size;
    const themeSize = new Blob([theme]).size;
    const totalSize = tasksSize + progressSize + themeSize;
    
    return {
      tasksSize,
      progressSize,
      themeSize,
      totalSize,
      available: true
    };
  } catch (error) {
    console.error('Error getting storage info:', error);
    return {
      tasksSize: 0,
      progressSize: 0,
      themeSize: 0,
      totalSize: 0,
      available: false
    };
  }
};
