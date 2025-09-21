'use client';

import { useGrowthTrackerActions } from '@/context/GrowthTrackerContext';
import { generateSampleTasks } from '@/utils/sampleData';
import { generateSampleProgressData } from '@/utils/sampleProgressData';
import { useState } from 'react';

export const SampleDataLoader = () => {
  const { addTask, setProgress } = useGrowthTrackerActions();
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadSampleData = async () => {
    setIsLoading(true);
    
    try {
      // Generate sample tasks
      const sampleTasks = generateSampleTasks();
      
      // Add each task
      for (const task of sampleTasks) {
        addTask({
          name: task.name,
          category: task.category,
          color: task.color,
          backgroundColor: task.backgroundColor
        });
      }
      
      // Wait a bit for tasks to be added
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate sample progress data using the actual task IDs from the context
      // We need to get the tasks that were just added
      const sampleProgress = generateSampleProgressData(sampleTasks.map(t => t.id));
      
      // Add progress entries
      for (const progress of sampleProgress) {
        setProgress(progress.taskId, progress.date, progress.intensity);
      }
      
    } catch (error) {
      console.error('Error loading sample data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLoadSampleData}
      disabled={isLoading}
      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </>
      ) : (
        <>
          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Load Sample Data
        </>
      )}
    </button>
  );
};
