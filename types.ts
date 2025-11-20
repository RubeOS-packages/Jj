// Enum for application view states if needed, though we are mostly using modal overlay
export enum TimerState {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
  FINISHED = 'FINISHED',
}

export interface PlaceResult {
  title: string;
  uri: string;
  address?: string;
  rating?: string;
  userReviewCount?: number;
}

export interface SearchState {
  isOpen: boolean;
  query: string;
  results: PlaceResult[];
  isLoading: boolean;
  error: string | null;
}

// Helper type for coordinates
export interface Coordinates {
  latitude: number;
  longitude: number;
}