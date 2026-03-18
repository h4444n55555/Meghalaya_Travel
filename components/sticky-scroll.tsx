'use client';
import Image from "next/image";
import React, { forwardRef, useMemo } from "react";

type StickyScrollGalleryProps = {
  images: string[];
};

function chunkIntoColumns(images: string[], columnCount: number) {
  const cols: string[][] = Array.from({ length: columnCount }, () => []);
  images.forEach((src, idx) => cols[idx % columnCount]!.push(src));
  return cols;
}

function reduceCenterColumnByOne(
  cols: [string[], string[], string[]]
): [string[], string[], string[]] {
  const [left, center, right] = cols;
  if (center.length <= 0) return cols;

  const moved = center[center.length - 1];
  if (!moved) return cols;

  // Move one item out of the center column (keeps all images, just rebalances).
  center.pop();
  (left.length <= right.length ? left : right).push(moved);

  return [left, center, right];
}

const Component = forwardRef<HTMLElement, StickyScrollGalleryProps>(
  ({ images }, ref) => {
    const [left, center, right] = useMemo(
      () =>
        reduceCenterColumnByOne(
          chunkIntoColumns(images, 3) as [string[], string[], string[]]
        ),
      [images]
    );

  return (
    <main className="bg-white w-full max-w-full" ref={ref}>
      <section className="w-full max-w-full bg-white px-3 sm:px-5 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 max-w-full">
          <div className="grid gap-2 md:gap-3 col-span-12 md:col-span-4 min-w-0">
            {left.map((src) => (
              <figure key={src} className="w-full">
                <div className="relative w-full max-w-full aspect-[3/4] overflow-hidden rounded-md">
                  <Image
                    src={src}
                    alt="Gallery image"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    quality={70}
                  />
                </div>
              </figure>
            ))}
          </div>

          <div className="grid gap-2 md:gap-3 col-span-12 md:col-span-4 min-w-0 md:sticky md:top-0 md:h-screen md:py-3">
            {center.map((src) => (
              <figure key={src} className="w-full">
                <div className="relative w-full max-w-full aspect-[3/4] md:aspect-auto md:h-[calc((100vh-2rem-0.5rem)/3)] overflow-hidden rounded-md">
                  <Image
                    src={src}
                    alt="Gallery image"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    quality={70}
                  />
                </div>
              </figure>
            ))}
          </div>

          <div className="grid gap-2 md:gap-3 col-span-12 md:col-span-4 min-w-0">
            {right.map((src) => (
              <figure key={src} className="w-full">
                <div className="relative w-full max-w-full aspect-[3/4] overflow-hidden rounded-md">
                  <Image
                    src={src}
                    alt="Gallery image"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                    quality={70}
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
    );
  }
);

Component.displayName = 'Component';

export default Component;