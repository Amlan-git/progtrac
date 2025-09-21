'use client';

import { useGrowthTracker, useGrowthTrackerActions } from '@/context/GrowthTrackerContext';
import { getMonthName, addMonths, getWeekDays } from '@/utils/dateUtils';

export const CalendarHeader = () => {
  const { state } = useGrowthTracker();
  const { setCurrentMonth, setViewMode } = useGrowthTrackerActions();

  const { currentMonth, viewMode } = state.calendar;

  const handlePreviousMonth = () => {
    if (viewMode === 'week') {
      // For week view, go back 7 days
      const newDate = new Date(currentMonth);
      newDate.setDate(newDate.getDate() - 7);
      setCurrentMonth(newDate);
    } else {
      // For month view, go back 1 month
      const newMonth = addMonths(currentMonth, -1);
      setCurrentMonth(newMonth);
    }
  };

  const handleNextMonth = () => {
    if (viewMode === 'week') {
      // For week view, go forward 7 days
      const newDate = new Date(currentMonth);
      newDate.setDate(newDate.getDate() + 7);
      setCurrentMonth(newDate);
    } else {
      // For month view, go forward 1 month
      const newMonth = addMonths(currentMonth, 1);
      setCurrentMonth(newMonth);
    }
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
  };

  const handleViewModeChange = (mode: 'week' | 'month') => {
    setViewMode(mode);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
      {/* Navigation */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button
          onClick={handlePreviousMonth}
          className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={viewMode === 'week' ? 'Previous week' : 'Previous month'}
        >
          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={handleNextMonth}
          className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label={viewMode === 'week' ? 'Next week' : 'Next month'}
        >
          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          onClick={handleToday}
          className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
        >
          {viewMode === 'week' ? 'This Week' : 'Today'}
        </button>
      </div>

      {/* Month/Year Display */}
      <div className="flex items-center">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
          {viewMode === 'week' 
            ? (() => {
                const weekDays = getWeekDays(currentMonth);
                const startDate = weekDays[0];
                const endDate = weekDays[6];
                return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
              })()
            : getMonthName(currentMonth)
          }
        </h2>
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center space-x-1 sm:space-x-2">
        <button
          onClick={() => handleViewModeChange('month')}
          className={`px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 ${
            viewMode === 'month'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          Month
        </button>
        <button
          onClick={() => handleViewModeChange('week')}
          className={`px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-200 ${
            viewMode === 'week'
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          Week
        </button>
      </div>
    </div>
  );
};
