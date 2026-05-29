"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useMemeStore } from "@/store/useMemeStore";
import { useRouter } from "next/navigation";

// Mock data
const TEMPLATES = [
  { id: "1", name: "Drake Hotline Bling", url: "https://i.imgflip.com/30b1gx.jpg" },
  { id: "2", name: "Two Buttons", url: "https://i.imgflip.com/1g8my4.jpg" },
  { id: "3", name: "Distracted Boyfriend", url: "https://i.imgflip.com/1ur9b0.jpg" },
  { id: "4", name: "Change My Mind", url: "https://i.imgflip.com/24y43o.jpg" },
  { id: "5", name: "Expanding Brain", url: "https://i.imgflip.com/1jwhww.jpg" },
  { id: "6", name: "Mocking Spongebob", url: "https://i.imgflip.com/1otk96.jpg" },
];

export default function TemplatesPage() {
  const setBackgroundImage = useMemeStore((state) => state.setBackgroundImage);
  const router = useRouter();

  const handleUseTemplate = (url: string) => {
    setBackgroundImage(url);
    router.push("/editor");
  };

  return (
    <div className="container py-8 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Meme Templates</h1>
          <p className="text-muted-foreground">Choose a template to start creating your meme.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search templates..." className="pl-8" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {TEMPLATES.map((template) => (
          <Card key={template.id} className="overflow-hidden flex flex-col group cursor-pointer hover:border-primary transition-colors">
            <div className="aspect-square bg-muted relative flex items-center justify-center p-4">
              <img 
                src={template.url} 
                alt={template.name}
                className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardFooter className="p-4 flex flex-col items-start gap-2 border-t">
              <span className="font-medium text-sm truncate w-full">{template.name}</span>
              <Button 
                size="sm" 
                className="w-full" 
                variant="secondary"
                onClick={() => handleUseTemplate(template.url)}
              >
                Use Template
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
