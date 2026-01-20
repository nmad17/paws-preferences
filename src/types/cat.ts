export interface Cat {
  id: number;
  name: string;
  tagline: string;
  imageUrl: string;
}

export type SwipeDirection = 'left' | 'right' | null;

export interface GameState {
  currentIndex: number;
  likedCats: Cat[];
  isComplete: boolean;
}
