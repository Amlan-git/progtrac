'use client';

import { useState } from 'react';
import { useGrowthTracker, useGrowthTrackerActions } from '@/context/GrowthTrackerContext';
import { getTaskBackgroundColor, getTaskBorderColor } from '@/utils/colorPalette';
import { formatDate, isToday } from '@/utils/dateUtils';
import { useComponentKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

interface ProgressCellProps {
  taskId: string;
  date: Date;
  isHeader?: boolean;
}

export const ProgressCell = ({ taskId, date, isHeader = false }: ProgressCellProps) => {
  const { state } = useGrowthTracker();
  const { setProgress } = useGrowthTrackerActions();
  const [isHovered, setIsHovered] = useState(false);

  // Find the task
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return null;

  // Find progress entry for this task and date
  const dateString = formatDate(date);
  const progressEntry = state.progress.find(
    p => p.taskId === taskId && p.date === dateString
  );
  const intensity = progressEntry?.intensity || 0;

  // Handle intensity cycling
  const handleClick = () => {
    if (isHeader) return;
    
    const newIntensity = ((intensity + 1) % 5) as 0 | 1 | 2 | 3 | 4;
    setProgress(taskId, dateString, newIntensity);
  };

  // Handle keyboard shortcuts
  useComponentKeyboardShortcuts(
    (newIntensity) => {
      if (!isHeader) {
        setProgress(taskId, dateString, newIntensity);
      }
    },
    () => {
      if (!isHeader) {
        handleClick();
      }
    }
  );

  // Handle mouse events
  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  // Get colors based on intensity
  const backgroundColor = getTaskBackgroundColor(task.color, intensity);
  const borderColor = getTaskBorderColor(task.color, intensity);
  const isCurrentDay = isToday(date);

  // Header cell (shows task name)
  if (isHeader) {
    return (
      <div className="flex items-center justify-center p-2 bg-gray-50 dark:bg-gray-700 border-r border-gray-200 dark:border-gray-600">
        <div className="flex items-center space-x-2 min-w-0">
          <div
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ backgroundColor: task.backgroundColor }}
          />
          <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {task.name}
          </span>
        </div>
      </div>
    );
  }

  // Progress cell
  return (
    <div
      className={`
        w-6 h-6 sm:w-8 sm:h-8 rounded-lg border-2 transition-all duration-200 ease-in-out cursor-pointer
        flex items-center justify-center text-xs font-medium relative
        ${isCurrentDay ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
        ${isHovered ? 'scale-110 shadow-lg' : 'hover:scale-105'}
        ${intensity === 0 ? 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600' : ''}
      `}
      style={{
        backgroundColor: intensity > 0 ? backgroundColor : undefined,
        borderColor: intensity > 0 ? borderColor : undefined,
        opacity: intensity > 0 ? 0.7 + (intensity * 0.075) : 1, // Vary opacity based on intensity
      }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      tabIndex={0}
      role="button"
      aria-label={`Progress for ${task.name} on ${date.toLocaleDateString()}. Current intensity: ${intensity}. Click to cycle intensity.`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
          {intensity > 0 && (
            <span className="text-white font-bold drop-shadow-sm text-xs sm:text-sm">
              {intensity}
            </span>
          )}
      
      {/* Tooltip */}
      {isHovered && (
        <div className="absolute z-10 px-2 py-1 text-xs text-white bg-gray-900 rounded shadow-lg pointer-events-none transform -translate-y-8">
          <div className="text-center">
            <div className="font-medium">{task.name}</div>
            <div className="text-gray-300">{date.toLocaleDateString()}</div>
            <div className="text-gray-300">
              Intensity: {intensity === 0 ? 'None' : intensity}
            </div>
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
};
