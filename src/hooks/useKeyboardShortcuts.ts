import { useEffect, useState } from 'react';
import { useGrowthTrackerActions } from '@/context/GrowthTrackerContext';

/**
 * Custom hook for handling keyboard shortcuts
 */
export const useKeyboardShortcuts = () => {
  const {
    setCurrentMonth,
    setViewMode,
    setUIState,
    addTask
  } = useGrowthTrackerActions();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in input fields
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement ||
        (event.target as HTMLElement)?.contentEditable === 'true'
      ) {
        return;
      }

      const isCtrlOrCmd = event.ctrlKey || event.metaKey;

      // Navigation shortcuts
      if (isCtrlOrCmd) {
        switch (event.key) {
          case 'ArrowLeft':
            event.preventDefault();
            setCurrentMonth(new Date(new Date().setMonth(new Date().getMonth() - 1)));
            break;
            
          case 'ArrowRight':
            event.preventDefault();
            setCurrentMonth(new Date(new Date().setMonth(new Date().getMonth() + 1)));
            break;
            
          case 't':
          case 'T':
            event.preventDefault();
            setCurrentMonth(new Date());
            break;
            
          case 'n':
          case 'N':
            event.preventDefault();
            setUIState({ isTaskModalOpen: true });
            break;
            
          case 's':
          case 'S':
            event.preventDefault();
            setUIState({ isSettingsModalOpen: true });
            break;
            
          case 'd':
          case 'D':
            event.preventDefault();
            setUIState({ theme: 'light' }); // Toggle theme
            break;
        }
      }

      // View mode shortcuts
      if (isCtrlOrCmd) {
        switch (event.key) {
          case 'm':
          case 'M':
            event.preventDefault();
            setViewMode('month');
            break;
            
          case 'w':
          case 'W':
            event.preventDefault();
            setViewMode('week');
            break;
        }
      }

      // Escape key to close modals
      if (event.key === 'Escape') {
        setUIState({
          isTaskModalOpen: false,
          isSettingsModalOpen: false,
          selectedTask: null,
          editingTask: null
        });
      }

      // Number keys for quick intensity selection (when a cell is focused)
      if (event.key >= '1' && event.key <= '4') {
        const intensity = parseInt(event.key) as 1 | 2 | 3 | 4;
        // This will be handled by the ProgressCell component
        // We can dispatch a custom event for this
        const customEvent = new CustomEvent('intensityKeyPress', {
          detail: { intensity }
        });
        window.dispatchEvent(customEvent);
      }

      // Space key for cycling intensity (when a cell is focused)
      if (event.key === ' ') {
        event.preventDefault();
        const customEvent = new CustomEvent('intensityCycle');
        window.dispatchEvent(customEvent);
      }
    };

    // Add event listener
    window.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setCurrentMonth, setViewMode, setUIState, addTask]);
};

/**
 * Hook for handling keyboard shortcuts in specific components
 * @param onIntensityKeyPress - Callback for intensity key press
 * @param onIntensityCycle - Callback for intensity cycle
 */
export const useComponentKeyboardShortcuts = (
  onIntensityKeyPress?: (intensity: 1 | 2 | 3 | 4) => void,
  onIntensityCycle?: () => void
) => {
  useEffect(() => {
    const handleIntensityKeyPress = (event: CustomEvent) => {
      if (onIntensityKeyPress) {
        onIntensityKeyPress(event.detail.intensity);
      }
    };

    const handleIntensityCycle = () => {
      if (onIntensityCycle) {
        onIntensityCycle();
      }
    };

    window.addEventListener('intensityKeyPress', handleIntensityKeyPress as EventListener);
    window.addEventListener('intensityCycle', handleIntensityCycle);

    return () => {
      window.removeEventListener('intensityKeyPress', handleIntensityKeyPress as EventListener);
      window.removeEventListener('intensityCycle', handleIntensityCycle);
    };
  }, [onIntensityKeyPress, onIntensityCycle]);
};

/**
 * Get keyboard shortcut help text
 * @returns Object with shortcut descriptions
 */
export const getKeyboardShortcuts = () => {
  return {
    navigation: {
      'Ctrl/Cmd + ←': 'Previous month',
      'Ctrl/Cmd + →': 'Next month',
      'Ctrl/Cmd + T': 'Go to today'
    },
    actions: {
      'Ctrl/Cmd + N': 'New task',
      'Ctrl/Cmd + S': 'Settings',
      'Ctrl/Cmd + D': 'Toggle theme'
    },
    view: {
      'Ctrl/Cmd + M': 'Month view',
      'Ctrl/Cmd + W': 'Week view'
    },
    progress: {
      '1-4': 'Set intensity level',
      'Space': 'Cycle intensity',
      'Escape': 'Close modals'
    }
  };
};

/**
 * Hook for showing keyboard shortcut help
 * @returns Object with shortcut help and visibility state
 */
export const useKeyboardShortcutHelp = () => {
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '?' && !event.ctrlKey && !event.metaKey) {
        setShowHelp(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    showHelp,
    setShowHelp,
    shortcuts: getKeyboardShortcuts()
  };
};
