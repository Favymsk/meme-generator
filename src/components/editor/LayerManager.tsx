"use client";

import { useMemeStore } from "@/store/useMemeStore";
import { Button } from "@/components/ui/button";
import { Trash2, GripVertical, Type, Image as ImageIcon } from "lucide-react";

export function LayerManager() {
  const { layers, selectedLayerId, selectLayer, removeLayer } = useMemeStore();

  return (
    <div className="p-4 flex flex-col h-full">
      <h3 className="font-semibold mb-4 text-lg">Layers</h3>
      
      {layers.length === 0 ? (
        <div className="text-sm text-muted-foreground text-center py-8">
          No layers added yet.
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
          {layers.map((layer) => (
            <div 
              key={layer.id}
              onClick={() => selectLayer(layer.id)}
              className={`flex items-center gap-2 p-2 rounded-md border cursor-pointer transition-colors ${
                selectedLayerId === layer.id ? 'bg-primary/10 border-primary' : 'bg-background hover:bg-muted'
              }`}
            >
              <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
              
              <div className="bg-muted p-1 rounded">
                {layer.type === "text" ? (
                  <Type className="w-4 h-4" />
                ) : (
                  <ImageIcon className="w-4 h-4" />
                )}
              </div>
              
              <div className="flex-1 truncate text-sm font-medium">
                {layer.type === "text" ? layer.content : "Image Sticker"}
              </div>
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  removeLayer(layer.id);
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
