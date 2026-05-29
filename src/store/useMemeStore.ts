import { create } from 'zustand';
import { MemeState, Layer } from '@/types/meme';

export const useMemeStore = create<MemeState>((set) => ({
  backgroundImage: null,
  layers: [],
  selectedLayerId: null,

  setBackgroundImage: (url) => set({ backgroundImage: url }),

  addLayer: (layerData) => set((state) => ({
    layers: [
      ...state.layers,
      {
        ...layerData,
        id: crypto.randomUUID(),
      } as Layer
    ]
  })),

  updateLayer: (id, updates) => set((state) => ({
    layers: state.layers.map((layer) =>
      layer.id === id ? { ...layer, ...updates } : layer
    )
  })),

  removeLayer: (id) => set((state) => ({
    layers: state.layers.filter((layer) => layer.id !== id),
    selectedLayerId: state.selectedLayerId === id ? null : state.selectedLayerId
  })),

  selectLayer: (id) => set({ selectedLayerId: id }),

  clearMeme: () => set({
    backgroundImage: null,
    layers: [],
    selectedLayerId: null
  }),
}));
