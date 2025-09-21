import { ProgressEntry } from '@/types';
import { formatDate, addMonths } from './dateUtils';

/**
 * Generate sample progress data for demonstration
 * @param taskIds - Array of task IDs to generate progress for
 * @returns Array of sample progress entries
 */
export const generateSampleProgressData = (taskIds: string[]): ProgressEntry[] => {
  const progress: ProgressEntry[] = [];
  const now = new Date();
  const startDate = addMonths(now, -1); // Start 1 month ago
  const endDate = now;
  
  // Generate specific progress entries to match the screenshot
  const specificProgress = [
    // JS - tutorial: 10/1 (intensity 2), 10/2 (intensity 4)
    { taskId: 'sample-task-5', date: '2024-10-01', intensity: 2 },
    { taskId: 'sample-task-5', date: '2024-10-02', intensity: 4 },
    
    // journalling: 10/3 (intensity 1), 10/5 (intensity 3)
    { taskId: 'sample-task-13', date: '2024-10-03', intensity: 1 },
    { taskId: 'sample-task-13', date: '2024-10-05', intensity: 3 },
    
    // Add some more realistic progress patterns
    { taskId: 'sample-task-1', date: '2024-09-30', intensity: 3 },
    { taskId: 'sample-task-1', date: '2024-10-01', intensity: 4 },
    { taskId: 'sample-task-1', date: '2024-10-02', intensity: 2 },
    
    { taskId: 'sample-task-2', date: '2024-10-01', intensity: 1 },
    { taskId: 'sample-task-2', date: '2024-10-03', intensity: 2 },
    
    { taskId: 'sample-task-8', date: '2024-10-02', intensity: 3 },
    { taskId: 'sample-task-8', date: '2024-10-04', intensity: 4 },
    { taskId: 'sample-task-8', date: '2024-10-06', intensity: 2 },
  ];
  
  // Add specific progress entries
  specificProgress.forEach(entry => {
    progress.push(entry as ProgressEntry);
  });
  
  // Generate some additional random progress for other tasks
  taskIds.forEach((taskId, taskIndex) => {
    // Skip the tasks we already have specific progress for
    if (['sample-task-1', 'sample-task-2', 'sample-task-5', 'sample-task-8', 'sample-task-13'].includes(taskId)) return;
    
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      // Generate random intensity with lower probability
      const intensity = Math.random() < 0.1 ? generateWeightedIntensity() : 0;
      
      if (intensity > 0) {
        progress.push({
          taskId,
          date: formatDate(currentDate),
          intensity
        });
      }
      
      // Move to next day
      currentDate.setDate(currentDate.getDate() + 1);
    }
  });
  
  return progress;
};

/**
 * Generate weighted random intensity (0-4)
 * Higher intensities are less likely
 * @returns Random intensity level
 */
const generateWeightedIntensity = (): 0 | 1 | 2 | 3 | 4 => {
  const random = Math.random();
  
  if (random < 0.4) return 0;      // 40% chance of no progress
  if (random < 0.7) return 1;      // 30% chance of light progress
  if (random < 0.85) return 2;     // 15% chance of medium progress
  if (random < 0.95) return 3;     // 10% chance of strong progress
  return 4;                        // 5% chance of very strong progress
};

/**
 * Generate sample progress for a specific task
 * @param taskId - The task ID
 * @param days - Number of days to generate progress for
 * @returns Array of progress entries for the task
 */
export const generateSampleProgressForTask = (taskId: string, days: number): ProgressEntry[] => {
  const progress: ProgressEntry[] = [];
  const now = new Date();
  
  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const intensity = generateWeightedIntensity();
    
    if (intensity > 0) {
      progress.push({
        taskId,
        date: formatDate(date),
        intensity
      });
    }
  }
  
  return progress;
};

/**
 * Generate sample progress with specific patterns
 * @param taskIds - Array of task IDs
 * @param pattern - The pattern to follow
 * @returns Array of progress entries following the pattern
 */
export const generateSampleProgressWithPattern = (
  taskIds: string[], 
  pattern: 'consistent' | 'sporadic' | 'increasing' | 'decreasing'
): ProgressEntry[] => {
  const progress: ProgressEntry[] = [];
  const now = new Date();
  const startDate = addMonths(now, -1); // Start 1 month ago
  const endDate = now;
  
  taskIds.forEach(taskId => {
    const currentDate = new Date(startDate);
    let dayIndex = 0;
    
    while (currentDate <= endDate) {
      let intensity: 0 | 1 | 2 | 3 | 4 = 0;
      
      switch (pattern) {
        case 'consistent':
          intensity = Math.random() < 0.8 ? 2 : 0; // 80% chance of medium progress
          break;
          
        case 'sporadic':
          intensity = generateWeightedIntensity();
          break;
          
        case 'increasing':
          const increasingChance = Math.min(0.9, 0.3 + (dayIndex / 30) * 0.6);
          if (Math.random() < increasingChance) {
            intensity = Math.min(4, Math.floor(1 + (dayIndex / 30) * 3)) as 0 | 1 | 2 | 3 | 4;
          }
          break;
          
        case 'decreasing':
          const decreasingChance = Math.max(0.1, 0.9 - (dayIndex / 30) * 0.8);
          if (Math.random() < decreasingChance) {
            intensity = Math.max(1, Math.floor(4 - (dayIndex / 30) * 3)) as 0 | 1 | 2 | 3 | 4;
          }
          break;
      }
      
      if (intensity > 0) {
        progress.push({
          taskId,
          date: formatDate(currentDate),
          intensity
        });
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
      dayIndex++;
    }
  });
  
  return progress;
};

/**
 * Generate sample progress for a specific date range
 * @param taskIds - Array of task IDs
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Array of progress entries for the date range
 */
export const generateSampleProgressForDateRange = (
  taskIds: string[],
  startDate: Date,
  endDate: Date
): ProgressEntry[] => {
  const progress: ProgressEntry[] = [];
  
  taskIds.forEach(taskId => {
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const intensity = generateWeightedIntensity();
      
      if (intensity > 0) {
        progress.push({
          taskId,
          date: formatDate(currentDate),
          intensity
        });
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
  });
  
  return progress;
};

/**
 * Get sample progress statistics
 * @param progress - Array of progress entries
 * @returns Object with progress statistics
 */
export const getSampleProgressStatistics = (progress: ProgressEntry[]) => {
  const stats = {
    totalEntries: progress.length,
    byIntensity: {
      0: 0,
      1: 0,
      2: 0,
      3: 0,
      4: 0
    },
    byTask: {} as Record<string, number>,
    byDate: {} as Record<string, number>,
    averageIntensity: 0,
    mostActiveDay: '',
    mostActiveTask: ''
  };
  
  let totalIntensity = 0;
  
  progress.forEach(entry => {
    stats.byIntensity[entry.intensity]++;
    stats.byTask[entry.taskId] = (stats.byTask[entry.taskId] || 0) + 1;
    stats.byDate[entry.date] = (stats.byDate[entry.date] || 0) + 1;
    totalIntensity += entry.intensity;
  });
  
  stats.averageIntensity = progress.length > 0 ? totalIntensity / progress.length : 0;
  
  // Find most active day
  const mostActiveDayEntry = Object.entries(stats.byDate).reduce((a, b) => 
    stats.byDate[a[0]] > stats.byDate[b[0]] ? a : b
  );
  stats.mostActiveDay = mostActiveDayEntry[0];
  
  // Find most active task
  const mostActiveTaskEntry = Object.entries(stats.byTask).reduce((a, b) => 
    stats.byTask[a[0]] > stats.byTask[b[0]] ? a : b
  );
  stats.mostActiveTask = mostActiveTaskEntry[0];
  
  return stats;
};

/**
 * Generate realistic sample progress data
 * @param taskIds - Array of task IDs
 * @returns Array of realistic progress entries
 */
export const generateRealisticSampleProgress = (taskIds: string[]): ProgressEntry[] => {
  const progress: ProgressEntry[] = [];
  const now = new Date();
  const startDate = addMonths(now, -3); // Start 3 months ago
  const endDate = now;
  
  taskIds.forEach((taskId, taskIndex) => {
    const currentDate = new Date(startDate);
    let streak = 0;
    let maxStreak = 0;
    
    while (currentDate <= endDate) {
      const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
      const isPast = currentDate < now;
      
      // Different behavior for different tasks
      const taskBehavior = taskIndex % 4;
      let intensity: 0 | 1 | 2 | 3 | 4 = 0;
      
      if (isPast) {
        switch (taskBehavior) {
          case 0: // Consistent daily task
            intensity = isWeekend ? (Math.random() < 0.3 ? 2 : 0) : (Math.random() < 0.8 ? 2 : 0);
            break;
            
          case 1: // Sporadic task
            intensity = generateWeightedIntensity();
            break;
            
          case 2: // Learning task (increasing over time)
            const learningChance = Math.min(0.9, 0.2 + (currentDate.getTime() - startDate.getTime()) / (endDate.getTime() - startDate.getTime()) * 0.7);
            if (Math.random() < learningChance) {
              intensity = Math.min(4, Math.floor(1 + (currentDate.getTime() - startDate.getTime()) / (endDate.getTime() - startDate.getTime()) * 3)) as 0 | 1 | 2 | 3 | 4;
            }
            break;
            
          case 3: // Wellness task (consistent but higher on weekends)
            if (isWeekend) {
              intensity = Math.random() < 0.9 ? 3 : 0;
            } else {
              intensity = Math.random() < 0.6 ? 2 : 0;
            }
            break;
        }
        
        // Maintain streaks
        if (intensity > 0) {
          streak++;
          maxStreak = Math.max(maxStreak, streak);
        } else {
          streak = 0;
        }
        
        // Break long streaks occasionally
        if (streak > 7 && Math.random() < 0.1) {
          intensity = 0;
          streak = 0;
        }
      }
      
      if (intensity > 0) {
        progress.push({
          taskId,
          date: formatDate(currentDate),
          intensity
        });
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
  });
  
  return progress;
};
