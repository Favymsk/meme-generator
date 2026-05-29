export type LayerType = "text" | "image";

export interface LayerStyle {
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  textAlign?: "left" | "center" | "right";
  isUppercase?: boolean;
}

export interface Layer {
  id: string;
  type: LayerType;
  content: string; // Text content or image URL
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  style?: LayerStyle;
}

export interface MemeState {
  backgroundImage: string | null;
  layers: Layer[];
  selectedLayerId: string | null;
  
  // Actions
  setBackgroundImage: (url: string | null) => void;
  addLayer: (layer: Omit<Layer, "id">) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  removeLayer: (id: string) => void;
  selectLayer: (id: string | null) => void;
  clearMeme: () => void;
}
