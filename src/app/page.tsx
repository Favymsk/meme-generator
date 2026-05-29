import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Image as ImageIcon, Download } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-b from-background to-muted/50 flex flex-col items-center text-center px-4">
        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6">
          <Sparkles className="w-3 h-3 mr-1" />
          The Ultimate Meme Generator
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl mb-6">
          Create Viral Memes in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Seconds</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-8">
          The fastest and easiest way to make memes. Upload an image, add text, drag it around, and export instantly. No watermarks.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/editor">
            <Button size="lg" className="gap-2 text-lg h-12 px-8">
              Open Editor <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/templates">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
              Browse Templates
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 px-4 container">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border shadow-sm">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <ImageIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">1. Upload or Select</h3>
            <p className="text-muted-foreground">Upload your own image or choose from our huge library of popular templates.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border shadow-sm">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">2. Customize</h3>
            <p className="text-muted-foreground">Add text, stickers, resize freely with drag-and-drop. Make it uniquely yours.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-card rounded-xl border shadow-sm">
            <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Download className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">3. Download & Share</h3>
            <p className="text-muted-foreground">Export your meme in high quality instantly. Ready to break the internet.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
