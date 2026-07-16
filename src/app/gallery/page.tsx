import { fetchPhotos } from "@/lib/photos";
import { GallerySlider } from "@/components/GallerySlider";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "The Gallery — Full Collection",
  description: "Slide through every framed piece in the exhibit.",
};

export default async function GalleryPage() {
  const photos = await fetchPhotos();

  return (
    <main>
      <GallerySlider photos={photos} />
    </main>
  );
}
