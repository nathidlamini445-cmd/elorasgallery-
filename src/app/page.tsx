import { fetchPhotos } from "@/lib/photos";
import { Hero } from "@/components/Hero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HallInterlude } from "@/components/HallInterlude";
import { About } from "@/components/About";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const photos = await fetchPhotos();

  return (
    <main>
      <SiteNav />
      <Hero />
      <GalleryGrid initialPhotos={photos} />
      <HallInterlude />
      <About />
      <SiteFooter />
    </main>
  );
}
