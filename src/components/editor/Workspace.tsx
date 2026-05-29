"use client";

import { useMemeStore } from "@/store/useMemeStore";
import { MemeCanvas } from "./MemeCanvas";
import { Button } from "@/components/ui/button";
import { Download, Copy, Trash2 } from "lucide-react";
import * as htmlToImage from "html-to-image";
import { toast } from "sonner";

export function Workspace() {
  const { backgroundImage, clearMeme, selectLayer } = useMemeStore();

  const handleDownload = async () => {
    selectLayer(null); // Deselect layers to remove UI rings
    // Wait for state to update
    await new Promise(resolve => setTimeout(resolve, 50));
    const node = document.getElementById("meme-export-area");
    if (!node) return;
    try {
      const dataUrl = await htmlToImage.toPng(node, { quality: 1, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `meme-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Meme downloaded successfully!");
    } catch (error) {
      toast.error("Failed to download meme.");
    }
  };

  const handleCopy = async () => {
    selectLayer(null);
    await new Promise(resolve => setTimeout(resolve, 50));
    const node = document.getElementById("meme-export-area");
    if (!node) return;
    try {
      const blob = await htmlToImage.toBlob(node, { quality: 1, pixelRatio: 2 });
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob })
        ]);
        toast.success("Meme copied to clipboard!");
      }
    } catch (error) {
      toast.error("Failed to copy meme.");
    }
  };

  return (
    <div className="flex-1 flex flex-col p-4 relative h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Canvas</h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={clearMeme} disabled={!backgroundImage}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>
          <Button variant="outline" size="sm" disabled={!backgroundImage} onClick={handleCopy}>
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
          <Button size="sm" disabled={!backgroundImage} onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto flex items-center justify-center bg-muted/20 border rounded-lg border-dashed p-4 relative">
        {backgroundImage ? (
          <MemeCanvas />
        ) : (
          <div className="text-center text-muted-foreground flex flex-col items-center">
            <p className="mb-2">No image loaded</p>
            <p className="text-sm">Upload an image or choose a template to start</p>
          </div>
        )}
      </div>
    </div>
  );
}
