import { Task } from '@/types';
import { getRandomColor } from './colorPalette';

/**
 * Generate sample tasks for demonstration
 * @returns Array of sample tasks
 */
export const generateSampleTasks = (): Task[] => {
  const now = new Date();
  
  return [
    {
      id: 'sample-task-1',
      name: 'Scaler live class',
      category: 'learning',
      color: 'blue',
      backgroundColor: '#2563eb',
      createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
    },
    {
      id: 'sample-task-2',
      name: 'DSA - tutorial',
      category: 'learning',
      color: 'green',
      backgroundColor: '#16a34a',
      createdAt: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000) // 14 days ago
    },
    {
      id: 'sample-task-3',
      name: 'DSA - assignments',
      category: 'coding',
      color: 'purple',
      backgroundColor: '#9333ea',
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    },
    {
      id: 'sample-task-4',
      name: 'leetcode',
      category: 'coding',
      color: 'orange',
      backgroundColor: '#ea580c',
      createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000) // 10 days ago
    },
    {
      id: 'sample-task-5',
      name: 'JS - tutorial',
      category: 'learning',
      color: 'yellow',
      backgroundColor: '#d97706',
      createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
    },
    {
      id: 'sample-task-6',
      name: 'JS - Assignments',
      category: 'coding',
      color: 'teal',
      backgroundColor: '#0d9488',
      createdAt: new Date(now.getTime() - 21 * 24 * 60 * 60 * 1000) // 21 days ago
    },
    {
      id: 'sample-task-7',
      name: 'project',
      category: 'coding',
      color: 'indigo',
      backgroundColor: '#4f46e5',
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    },
    {
      id: 'sample-task-8',
      name: 'Workout',
      category: 'wellness',
      color: 'pink',
      backgroundColor: '#db2777',
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    },
    {
      id: 'sample-task-9',
      name: 'dev - read/watch',
      category: 'learning',
      color: 'cyan',
      backgroundColor: '#0891b2',
      createdAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000) // 6 days ago
    },
    {
      id: 'sample-task-10',
      name: 'reading',
      category: 'personal',
      color: 'emerald',
      backgroundColor: '#059669',
      createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
    },
    {
      id: 'sample-task-11',
      name: 'meditation',
      category: 'wellness',
      color: 'violet',
      backgroundColor: '#7c3aed',
      createdAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000) // 8 days ago
    },
    {
      id: 'sample-task-12',
      name: 'house chores',
      category: 'chores',
      color: 'amber',
      backgroundColor: '#d97706',
      createdAt: new Date(now.getTime() - 9 * 24 * 60 * 60 * 1000) // 9 days ago
    },
    {
      id: 'sample-task-13',
      name: 'journalling',
      category: 'personal',
      color: 'rose',
      backgroundColor: '#e11d48',
      createdAt: new Date(now.getTime() - 12 * 24 * 60 * 60 * 1000) // 12 days ago
    }
  ];
};

/**
 * Generate a random sample task
 * @returns A random sample task
 */
export const generateRandomSampleTask = (): Task => {
  const categories: Array<Task['category']> = ['learning', 'coding', 'wellness', 'personal', 'chores'];
  const taskNames = [
    'Learn New Technology',
    'Practice Coding',
    'Exercise Routine',
    'Personal Project',
    'Household Chores',
    'Read Documentation',
    'Code Review',
    'Meditation',
    'Study Session',
    'Clean Workspace'
  ];
  
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  const randomName = taskNames[Math.floor(Math.random() * taskNames.length)];
  const randomColor = getRandomColor();
  
  return {
    id: `random-task-${Date.now()}`,
    name: randomName,
    category: randomCategory,
    color: randomColor,
    backgroundColor: '#2563eb', // Will be updated with actual color
    createdAt: new Date()
  };
};

/**
 * Get sample tasks by category
 * @param category - The category to filter by
 * @returns Array of sample tasks for the category
 */
export const getSampleTasksByCategory = (category: Task['category']): Task[] => {
  return generateSampleTasks().filter(task => task.category === category);
};

/**
 * Get sample tasks count by category
 * @returns Object with task counts per category
 */
export const getSampleTasksCountByCategory = (): Record<Task['category'], number> => {
  const tasks = generateSampleTasks();
  const counts = {
    learning: 0,
    coding: 0,
    wellness: 0,
    personal: 0,
    chores: 0
  };
  
  tasks.forEach(task => {
    counts[task.category]++;
  });
  
  return counts;
};

/**
 * Get sample tasks with specific color
 * @param color - The color to filter by
 * @returns Array of sample tasks with the specified color
 */
export const getSampleTasksByColor = (color: string): Task[] => {
  return generateSampleTasks().filter(task => task.color === color);
};

/**
 * Get sample tasks created in the last N days
 * @param days - Number of days to look back
 * @returns Array of sample tasks created in the last N days
 */
export const getSampleTasksByDateRange = (days: number): Task[] => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return generateSampleTasks().filter(task => task.createdAt >= cutoffDate);
};

/**
 * Get sample tasks sorted by creation date
 * @param ascending - Whether to sort in ascending order (default: false)
 * @returns Array of sample tasks sorted by creation date
 */
export const getSampleTasksSortedByDate = (ascending: boolean = false): Task[] => {
  const tasks = generateSampleTasks();
  return tasks.sort((a, b) => {
    const dateA = a.createdAt.getTime();
    const dateB = b.createdAt.getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

/**
 * Get sample tasks with random colors
 * @returns Array of sample tasks with random colors assigned
 */
export const getSampleTasksWithRandomColors = (): Task[] => {
  return generateSampleTasks().map(task => ({
    ...task,
    color: getRandomColor()
  }));
};
