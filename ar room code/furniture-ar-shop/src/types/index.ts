export interface Furniture {
  id: string;
  name: string;
  modelUrl: string;
  thumbnailUrl: string;
}

export interface Room {
  id: string;
  name: string;
  modelUrl: string;
}

export interface ARSession {
  isActive: boolean;
  currentRoom: Room | null;
  currentFurniture: Furniture | null;
}