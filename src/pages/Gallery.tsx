import { useState } from "react";
import { motion } from "framer-motion";
import Masonry from "react-masonry-css";
import PageTransition from "../components/common/PageTransition";
import Modal from "../components/common/Modal";
import memes from "../data/memes.json";
import type { Meme } from "../types";

const breakpointColumns = {
  default: 4,
  1280: 3,
  1024: 2,
  640: 1,
};

export default function Gallery() {
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => new Set(prev).add(id));
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-6 py-32">
        {/* 헤더 */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-600 mb-4">01</p>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
            GALLERY
          </h1>
        </motion.div>

        {/* 갤러리 */}
        <Masonry
          breakpointCols={breakpointColumns}
          className="flex -ml-6 w-auto"
          columnClassName="pl-6 bg-clip-padding"
        >
          {memes.map((meme, index) => (
            <motion.div
              key={meme.id}
              className="mb-6 group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedMeme(meme as Meme)}
            >
              <motion.div
                className="relative overflow-hidden bg-gray-900"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* 로딩 스켈레톤 */}
                {!loadedImages.has(meme.id) && (
                  <div className="absolute inset-0 bg-gray-900 animate-pulse" />
                )}

                {/* 이미지 */}
                <img
                  src={meme.imageUrl}
                  alt={meme.caption || "Meme"}
                  className={`w-full h-auto transition-all duration-500 grayscale hover:grayscale-0 ${
                    loadedImages.has(meme.id)
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                  onLoad={() => handleImageLoad(meme.id)}
                  loading="lazy"
                />

                {/* 오버레이 */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    {meme.caption && (
                      <p className="text-white text-lg font-medium">{meme.caption}</p>
                    )}
                    <p className="text-gray-400 text-xs mt-2 tracking-wider">CLICK TO EXPAND</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </Masonry>

        {/* 빈 상태 */}
        {memes.length === 0 && (
          <motion.div
            className="text-center py-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-600 text-xl">
              NO MEMES YET
            </p>
          </motion.div>
        )}
      </div>

      {/* Lightbox 모달 */}
      <Modal isOpen={!!selectedMeme} onClose={() => setSelectedMeme(null)}>
        {selectedMeme && (
          <div className="flex flex-col items-center">
            <img
              src={selectedMeme.imageUrl}
              alt={selectedMeme.caption || "Meme"}
              className="max-w-full max-h-[70vh]"
            />
            <div className="mt-6 text-center">
              {selectedMeme.caption && (
                <p className="text-2xl text-white font-medium">{selectedMeme.caption}</p>
              )}
              {selectedMeme.originalUrl && (
                <a
                  href={selectedMeme.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm text-gray-500 hover:text-white tracking-wider transition-colors"
                >
                  VIEW ORIGINAL →
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
