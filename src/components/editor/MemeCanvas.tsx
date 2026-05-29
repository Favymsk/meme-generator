"use client";

import { useRef, useEffect, useState } from "react";
import { Rnd } from "react-rnd";
import { useMemeStore } from "@/store/useMemeStore";
import { Layer } from "@/types/meme";

export function MemeCanvas() {
  const { backgroundImage, layers, updateLayer, selectLayer, selectedLayerId } = useMemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!backgroundImage) return;
    
    // Load image to get its natural dimensions and scale it to fit the container
    const img = new Image();
    img.src = backgroundImage;
    img.onload = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;
        
        const ratio = Math.min(containerWidth / img.width, containerHeight / img.height);
        setDimensions({
          width: img.width * ratio,
          height: img.height * ratio
        });
      }
    };
  }, [backgroundImage]);

  const handleDragStop = (id: string, d: { x: number; y: number }) => {
    updateLayer(id, { x: d.x, y: d.y });
  };

  const handleResizeStop = (
    id: string,
    e: any,
    direction: any,
    ref: HTMLElement,
    delta: any,
    position: { x: number; y: number }
  ) => {
    updateLayer(id, {
      width: parseInt(ref.style.width),
      height: parseInt(ref.style.height),
      ...position
    });
  };

  if (!backgroundImage) return null;

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex items-center justify-center overflow-hidden"
      onClick={() => selectLayer(null)}
    >
      <div 
        id="meme-export-area"
        className="relative bg-black/5"
        style={{ width: dimensions.width, height: dimensions.height }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background Image */}
        <img 
          src={backgroundImage} 
          alt="Meme template" 
          className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
        />

        {/* Layers */}
        {layers.map((layer) => (
          <Rnd
            key={layer.id}
            position={{ x: layer.x, y: layer.y }}
            size={{ width: layer.width, height: layer.height }}
            onDragStop={(e, d) => handleDragStop(layer.id, d)}
            onResizeStop={(e, dir, ref, delta, pos) => handleResizeStop(layer.id, e, dir, ref, delta, pos)}
            onClick={() => selectLayer(layer.id)}
            bounds="parent"
            className={`flex items-center justify-center group ${selectedLayerId === layer.id ? 'ring-2 ring-primary border border-primary z-10' : ''}`}
            enableResizing={{
              top: true, right: true, bottom: true, left: true,
              topRight: true, bottomRight: true, bottomLeft: true, topLeft: true
            }}
          >
            {layer.type === "text" ? (
              <div 
                className="w-full h-full break-words outline-none flex items-center justify-center cursor-move"
                style={{
                  color: layer.style?.fill || "white",
                  fontSize: `${layer.style?.fontSize || 32}px`,
                  fontFamily: layer.style?.fontFamily || "Impact, sans-serif",
                  textAlign: layer.style?.textAlign || "center",
                  textTransform: layer.style?.isUppercase ? "uppercase" : "none",
                  textShadow: layer.style?.stroke ? `
                    -${layer.style.strokeWidth || 2}px -${layer.style.strokeWidth || 2}px 0 ${layer.style.stroke},  
                     ${layer.style.strokeWidth || 2}px -${layer.style.strokeWidth || 2}px 0 ${layer.style.stroke},
                    -${layer.style.strokeWidth || 2}px  ${layer.style.strokeWidth || 2}px 0 ${layer.style.stroke},
                     ${layer.style.strokeWidth || 2}px  ${layer.style.strokeWidth || 2}px 0 ${layer.style.stroke}
                  ` : "none"
                }}
              >
                {layer.content}
              </div>
            ) : (
              <img src={layer.content} alt="Sticker" className="w-full h-full object-contain pointer-events-none" />
            )}
          </Rnd>
        ))}
      </div>
    </div>
  );
}
