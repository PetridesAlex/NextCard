import { useState } from 'react'
import { motion } from 'framer-motion'

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0)
  const main = images[idx] ?? images[0]

  return (
    <div className="space-y-4">
      <motion.div
        key={main}
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="aspect-[4/3] overflow-hidden rounded-3xl bg-bg ring-1 ring-border"
      >
        <img src={main} alt={alt} className="h-full w-full object-cover" loading="eager" />
      </motion.div>
      {images.length > 1 ? (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIdx(i)}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-xl ring-2 transition ${
                i === idx ? 'ring-accent' : 'ring-transparent hover:ring-border'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
