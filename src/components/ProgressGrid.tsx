'use client';

import { useGrowthTracker } from '@/context/GrowthTrackerContext';
import { ProgressCell } from './ProgressCell';
import { CalendarHeader } from './CalendarHeader';
import { getDaysInMonth, getWeekDays, formatDate, isToday } from '@/utils/dateUtils';

export const ProgressGrid = () => {
  const { state } = useGrowthTracker();
  const { tasks, calendar } = state;
  const { currentMonth, viewMode } = calendar;

  // Get days to display based on view mode
  const daysToShow = viewMode === 'week' 
    ? getWeekDays(currentMonth) // Show week containing the current month date
    : getDaysInMonth(currentMonth);


  // Get day headers (Monday to Sunday)
  const dayHeaders = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (tasks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <CalendarHeader />
        
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No Progress Data
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Create tasks and start tracking your progress to see your growth journey!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
      <CalendarHeader />
      
      {/* Grid Container */}
      <div className="overflow-x-auto">
        <div className="min-w-max" style={{ minWidth: '500px' }}>
          {/* Header Row */}
          <div className="flex">
            {/* Empty cell for task names column */}
            <div className="w-32 sm:w-48 p-2 sm:p-3 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-600 flex-shrink-0">
              <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">
                Tasks
              </span>
            </div>
            
            {/* Day headers */}
            <div className="flex items-center p-2 min-w-max">
              {daysToShow.map((day, index) => (
                <div
                  key={index}
                  className={`w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs font-medium rounded-lg flex-shrink-0 mx-0.5 sm:mx-1 ${
                    isToday(day)
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                      : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200'
                  }`}
                  title={`Day ${index + 1}: ${day.toLocaleDateString()}`}
                >
                  <span className="text-xs sm:text-sm">
                    {`${day.getMonth() + 1}/${day.getDate()}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Task Rows */}
          <div>
            {tasks.map((task, taskIndex) => (
              <div key={task.id} className="flex items-center">
                {/* Task name cell */}
                <div className="w-32 sm:w-48 p-2 sm:p-3 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-600 border-b border-gray-200 dark:border-gray-600 flex-shrink-0">
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <div
                      className="w-2 h-2 sm:w-3 sm:h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: task.backgroundColor }}
                    />
                    <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white truncate">
                      {task.name}
                    </span>
                  </div>
                </div>
                
                {/* Progress cells container */}
                <div className="flex items-center p-1 sm:p-2 min-w-max">
                  {daysToShow.map((day, dayIndex) => (
                    <div key={`${task.id}-${formatDate(day)}`} className="mx-0.5 sm:mx-1">
                      <ProgressCell
                        taskId={task.id}
                        date={day}
                        isHeader={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Intensity:
            </span>
            <div className="flex items-center space-x-2">
              {[0, 1, 2, 3, 4].map((intensity) => (
                <div key={intensity} className="flex items-center space-x-1">
                  <div
                    className={`w-4 h-4 rounded border ${
                      intensity === 0
                        ? 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600'
                        : 'bg-blue-500 border-blue-500'
                    }`}
                    style={{
                      opacity: intensity === 0 ? 1 : intensity * 0.25 + 0.25
                    }}
                  />
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {intensity === 0 ? 'None' : intensity}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Click cells to track progress
          </div>
        </div>
      </div>
    </div>
  );
};
