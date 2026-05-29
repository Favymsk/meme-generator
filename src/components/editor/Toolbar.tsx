"use client";

import { useRef } from "react";
import { useMemeStore } from "@/store/useMemeStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Type, Image as ImageIcon, Smile, TypeOutline } from "lucide-react";

export function Toolbar() {
  const { setBackgroundImage, addLayer, selectedLayerId, updateLayer, layers } = useMemeStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedLayer = layers.find(l => l.id === selectedLayerId);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setBackgroundImage(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddText = () => {
    addLayer({
      type: "text",
      content: "DOUBLE TAP TO EDIT",
      x: 50,
      y: 50,
      width: 300,
      height: 60,
      rotation: 0,
      style: {
        fontSize: 32,
        fontFamily: "Impact, sans-serif",
        fill: "#ffffff",
        stroke: "#000000",
        strokeWidth: 2,
        textAlign: "center",
        isUppercase: true,
      }
    });
  };

  return (
    <div className="p-4 flex flex-col gap-6 h-full">
      <div>
        <h3 className="font-semibold mb-4 text-lg">Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="flex flex-col h-auto py-4 gap-2" onClick={() => fileInputRef.current?.click()}>
            <ImageIcon className="w-6 h-6" />
            <span className="text-xs">Upload</span>
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
          
          <Button variant="outline" className="flex flex-col h-auto py-4 gap-2" onClick={handleAddText}>
            <Type className="w-6 h-6" />
            <span className="text-xs">Add Text</span>
          </Button>
          
          <Button variant="outline" className="flex flex-col h-auto py-4 gap-2" disabled>
            <Smile className="w-6 h-6" />
            <span className="text-xs">Stickers</span>
          </Button>
          
          <Button variant="outline" className="flex flex-col h-auto py-4 gap-2" disabled>
            <TypeOutline className="w-6 h-6" />
            <span className="text-xs">AI Caption</span>
          </Button>
        </div>
      </div>

      {selectedLayer && selectedLayer.type === "text" && (
        <div className="flex-1 flex flex-col gap-4 border-t pt-6">
          <h3 className="font-semibold">Text Properties</h3>
          
          <div className="space-y-2">
            <Label>Text Content</Label>
            <Input 
              value={selectedLayer.content} 
              onChange={(e) => updateLayer(selectedLayer.id, { content: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Font Size: {selectedLayer.style?.fontSize}px</Label>
            <Slider 
              value={[selectedLayer.style?.fontSize || 32]} 
              min={12} 
              max={120} 
              step={1}
              onValueChange={(vals) => updateLayer(selectedLayer.id, { style: { ...selectedLayer.style, fontSize: Array.isArray(vals) ? vals[0] : vals as unknown as number }})}
            />
          </div>

          <div className="space-y-2">
            <Label>Text Color</Label>
            <div className="flex gap-2">
              <Input 
                type="color" 
                value={selectedLayer.style?.fill || "#ffffff"}
                onChange={(e) => updateLayer(selectedLayer.id, { style: { ...selectedLayer.style, fill: e.target.value }})}
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input 
                type="text" 
                value={selectedLayer.style?.fill || "#ffffff"}
                onChange={(e) => updateLayer(selectedLayer.id, { style: { ...selectedLayer.style, fill: e.target.value }})}
                className="flex-1 uppercase"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Stroke Color</Label>
            <div className="flex gap-2">
              <Input 
                type="color" 
                value={selectedLayer.style?.stroke || "#000000"}
                onChange={(e) => updateLayer(selectedLayer.id, { style: { ...selectedLayer.style, stroke: e.target.value }})}
                className="w-12 h-10 p-1 cursor-pointer"
              />
              <Input 
                type="text" 
                value={selectedLayer.style?.stroke || "#000000"}
                onChange={(e) => updateLayer(selectedLayer.id, { style: { ...selectedLayer.style, stroke: e.target.value }})}
                className="flex-1 uppercase"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
