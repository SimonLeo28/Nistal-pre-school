import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Camera } from 'lucide-react';
import { schoolConfig, type GalleryImage } from '../../config/schoolConfig';
import { ScrollReveal } from '../../components/Animations/MotionPrimitives';

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    if (selectedImage) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

  return (
    <section id="gallery" className="bg-[#FFF7E8]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFB9A8]/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Photo Gallery
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Glimpses of Joyful Learning
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            A peek into everyday creativity, play, and warm classroom moments.
          </p>
        </ScrollReveal>

        {/* Bento-style Responsive Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schoolConfig.galleryImages.map((img, idx) => (
            <ScrollReveal
              key={img.id}
              delay={idx * 0.05}
              className={img.span === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(img)}
                aria-label={`View larger image: ${img.caption}`}
                className="group relative block h-64 sm:h-72 w-full overflow-hidden rounded-[2rem] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] cursor-pointer text-left"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#344054]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-heading text-sm font-bold">{img.caption}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 backdrop-blur-xs">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#344054]/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.caption}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full overflow-hidden rounded-[2rem] bg-[#FFFDF7] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image preview"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#344054] shadow-md hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[75vh] w-full rounded-[1.5rem] object-cover"
              />
              <p className="px-4 py-3 text-center font-heading text-base font-bold text-[#344054]">
                {selectedImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

