// Task interface for managing individual tasks
export interface Task {
  id: string;
  name: string;
  category: 'learning' | 'coding' | 'wellness' | 'personal' | 'chores';
  color: string;           // Color name from palette
  backgroundColor: string;  // Hex color for background
  createdAt: Date;
}

// Progress entry for tracking daily progress
export interface ProgressEntry {
  taskId: string;
  date: string;           // YYYY-MM-DD format
  intensity: 0 | 1 | 2 | 3 | 4;  // 0=empty, 1=light, 2=medium, 3=strong, 4=very strong
}

// Calendar configuration for navigation and view modes
export interface CalendarConfig {
  currentMonth: Date;
  selectedDate: Date;
  viewMode: 'week' | 'month';
}

// UI state for modals and theme management
export interface UIState {
  isTaskModalOpen: boolean;
  isSettingsModalOpen: boolean;
  selectedTask: Task | null;
  editingTask: Task | null;
  theme: 'light' | 'dark';
}

// Color shade interface for the color palette
export interface ColorShade {
  light: string;      // Intensity 1
  medium: string;     // Intensity 2
  strong: string;     // Intensity 3
  veryStrong: string; // Intensity 4
}

// Main application state
export interface GrowthTrackerState {
  tasks: Task[];
  progress: ProgressEntry[];
  calendar: CalendarConfig;
  ui: UIState;
}

// Action types for the reducer
export type GrowthTrackerAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_PROGRESS'; payload: ProgressEntry }
  | { type: 'SET_CURRENT_MONTH'; payload: Date }
  | { type: 'SET_VIEW_MODE'; payload: 'week' | 'month' }
  | { type: 'SET_UI_STATE'; payload: Partial<UIState> }
  | { type: 'SET_CALENDAR'; payload: Partial<CalendarConfig> }
  | { type: 'LOAD_DATA' }
  | { type: 'CLEAR_DATA' };

// Category options for tasks
export type TaskCategory = 'learning' | 'coding' | 'wellness' | 'personal' | 'chores';

// Intensity levels for progress tracking
export type IntensityLevel = 0 | 1 | 2 | 3 | 4;

// Theme options
export type ThemeType = 'light' | 'dark';

// View mode options
export type ViewMode = 'week' | 'month';
