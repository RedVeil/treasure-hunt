import { atom } from 'jotai';

export interface User {
  id: number;
  name: string;
  puzzleIds: string[];
}

export const userAtom = atom<User | null>(null);

export const addPuzzleIdAtom = atom(
  null, // It's write-only, so the first argument (read) is null
  (get, set, newPuzzleId: string) => {
    const currentUser = get(userAtom);
    
    if (currentUser) {
      // Create a new object with the appended puzzle ID
      set(userAtom, {
        ...currentUser,
        puzzleIds: [...currentUser.puzzleIds, newPuzzleId],
      });
    }
  }
);