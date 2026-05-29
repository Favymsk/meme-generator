import { Card, CardContent } from "@/components/ui/card";
import { FolderHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SavedMemesPage() {
  return (
    <div className="container py-8 max-w-6xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-2">Saved Memes</h1>
      <p className="text-muted-foreground mb-8">View and edit your previously created memes.</p>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-20 text-center border rounded-xl border-dashed bg-muted/10">
        <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <FolderHeart className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">No saved memes yet</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          You haven't saved any memes yet. Head over to the editor to create your first masterpiece!
        </p>
        <Link href="/editor">
          <Button size="lg">Create a Meme</Button>
        </Link>
      </div>
    </div>
  );
}
