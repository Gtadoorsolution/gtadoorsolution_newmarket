# Service photos

Drop **real service photos** here to replace the auto-generated branded banners.

## How to add / change a photo

1. Put an image file in this folder, e.g. `public/services/lock-rekeying.jpg`
   (JPG, PNG or WebP — Next will auto-convert to WebP/AVIF and resize).
2. Open `src/content/services.ts` and set the `image` field for that service:

   ```ts
   {
     slug: "lock-rekeying",
     title: "Lock Rekeying",
     short: "...",
     image: "/services/lock-rekeying.jpg", // <-- path is relative to /public
   }
   ```

3. Done. The photo now shows on the service page hero, the service cards on the
   home page and /services, and is optimized automatically by `next/image`.

Leave `image` empty (or remove it) to fall back to the generated banner.

Recommended photo size: at least **1200×630 px**, landscape. Real photos of your
team, van and completed jobs convert best for local SEO and trust.
