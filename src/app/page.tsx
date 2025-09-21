'use client';

import { useGrowthTracker, useGrowthTrackerActions } from '@/context/GrowthTrackerContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { ProgressGrid } from '@/components/ProgressGrid';
import { TaskList } from '@/components/TaskList';
import { SampleDataLoader } from '@/components/SampleDataLoader';
import { TaskModal } from '@/components/TaskModal';
import { SettingsModal } from '@/components/SettingsModal';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { useEffect, useState } from 'react';

export default function Home() {
  const { state } = useGrowthTracker();
  const { setUIState } = useGrowthTrackerActions();
  const [editingTask, setEditingTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  
  // Initialize keyboard shortcuts
  useKeyboardShortcuts();

  // Handle mounting and loading
  useEffect(() => {
    setMounted(true);
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading Growth Tracker..." />
      </div>
    );
  }

  const handleNewTask = () => {
    setEditingTask(null);
    setUIState({ isTaskModalOpen: true });
  };

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    setUIState({ isTaskModalOpen: true });
  };

  const handleCloseTaskModal = () => {
    setUIState({ isTaskModalOpen: false });
    setEditingTask(null);
  };

  const handleOpenSettings = () => {
    setUIState({ isSettingsModalOpen: true });
  };

  const handleCloseSettings = () => {
    setUIState({ isSettingsModalOpen: false });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading Growth Tracker..." />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Growth Tracker
                </h1>
                <span className="ml-2 sm:ml-3 px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                  Beta
                </span>
              </div>
              
                     <div className="flex items-center space-x-2 sm:space-x-4">
                       <SampleDataLoader />
                       <div className="text-xs text-gray-500 dark:text-gray-400">
                         {state.ui.theme}
                       </div>
                       <ThemeToggle />
                <button 
                  onClick={handleOpenSettings}
                  className="p-2 text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
                  title="Settings"
                >
                  <span className="sr-only">Settings</span>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {/* Task List Sidebar */}
            <div className="xl:col-span-1 order-2 xl:order-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Tasks
                  </h2>
                  <button 
                    onClick={handleNewTask}
                    className="inline-flex items-center px-2 sm:px-3 py-1.5 sm:py-2 border border-transparent text-xs sm:text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                  >
                    <svg className="h-3 w-3 sm:h-4 sm:w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="hidden sm:inline">New Task</span>
                    <span className="sm:hidden">+</span>
                  </button>
                </div>
                
                <TaskList onTaskEdit={handleEditTask} />
              </div>
            </div>

            {/* Progress Grid */}
            <div className="xl:col-span-3 order-1 xl:order-2">
              <ProgressGrid />
            </div>
          </div>
        </main>

        {/* Modals */}
        <TaskModal 
          isOpen={state.ui.isTaskModalOpen}
          onClose={handleCloseTaskModal}
          editingTask={editingTask}
        />
        
        <SettingsModal 
          isOpen={state.ui.isSettingsModalOpen}
          onClose={handleCloseSettings}
        />
      </div>
    </ErrorBoundary>
  );
}