"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { withPublicUrl } from "@/lib/photo-utils";
import type { Photo, PhotoRow } from "@/lib/types";
import { PhotoFrame } from "@/components/PhotoFrame";
import { Lightbox } from "@/components/Lightbox";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { GreekKeyBorder } from "@/components/GreekKeyBorder";
import { museumImages } from "@/lib/museum-images";
import { localExhibit } from "@/lib/local-exhibit";

type Props = {
  initialPhotos: Photo[];
};

export function GalleryGrid({ initialPhotos }: Props) {
  const [photos, setPhotos] = useState<Photo[]>(
    initialPhotos.length ? initialPhotos : localExhibit
  );
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    setPhotos(initialPhotos.length ? initialPhotos : localExhibit);
  }, [initialPhotos]);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url || url.includes("your-project")) return;

    const supabase = createClient();
    const channel = supabase
      .channel("gallery-photos")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "photos" },
        async () => {
          const { data } = await supabase
            .from("photos")
            .select("*")
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: false });
          if (data && data.length > 0) {
            setPhotos((data as PhotoRow[]).map(withPublicUrl));
          } else {
            setPhotos(localExhibit);
          }
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const openAt = useCallback((index: number) => {
    setActive(index);
  }, []);

  return (
    <section id="exhibit" className="relative scroll-mt-8 overflow-hidden">
      <GreekKeyBorder patternId="greek-key-exhibit-top" />

      <div className="relative safe-px py-20 sm:px-8 sm:py-28 lg:px-12">
        <SceneBackdrop
          src={museumImages.galleryHall.src}
          alt={museumImages.galleryHall.alt}
          positionClass="object-cover object-center"
          wash="section"
        />

        <div className="relative z-10 mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <p className="mb-3 font-display text-[11px] tracking-[0.4em] uppercase text-museum-gold">
            Exhibit
          </p>
          <h2 className="font-display text-3xl tracking-[0.06em] text-museum-bone sm:text-4xl md:text-5xl">
            On the wall
          </h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-museum-mist sm:text-base">
            Four pieces. Official release dates below each frame. Tap to step
            closer.
          </p>
        </div>

        <div className="relative z-10">
          <div className="masonry mx-auto max-w-6xl">
            {photos.map((photo, index) => (
              <PhotoFrame
                key={photo.id}
                photo={photo}
                index={index}
                onOpen={openAt}
              />
            ))}
          </div>
        </div>
      </div>

      <GreekKeyBorder patternId="greek-key-exhibit-bottom" />

      <Lightbox
        photos={photos}
        index={active}
        onClose={() => setActive(null)}
        onNavigate={setActive}
      />
    </section>
  );
}
