import { ImageGallery } from "@/components/image-gallery"
import { Layout } from "@/components/layout"

const sampleImages = [
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    alt: "Mountain landscape with morning mist",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80",
    alt: "Forest path surrounded by tall trees",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
    alt: "Golden sunset over rolling hills",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    alt: "Misty mountain peaks at dawn",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    alt: "Sunlight streaming through forest canopy",
    width: 1200,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800&q=80",
    alt: "Wildflowers in a meadow",
    width: 1200,
    height: 800,
  },
]

export function App() {
  return (
      <Layout>
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Image Gallery
          </h1>
          <p className="mt-3 text-muted-foreground">
            Click any image to view it in full size
          </p>
        </header>

        <ImageGallery images={sampleImages} columns={3} gap="md" />
      </div>
    </main>
      </Layout>
  )
}


export default App;
