import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../components/common/PageTransition";
import videos from "../data/youtube.json";
import type { YouTubeVideo } from "../types";

type CategoryFilter = 'all' | 'highlight' | 'fullstream' | 'other';

const categories: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'highlight', label: 'HIGHLIGHTS' },
  { value: 'fullstream', label: 'FULL STREAMS' },
  { value: 'other', label: 'OTHER' },
];

export default function Video() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  
  const typedVideos = videos as YouTubeVideo[];
  
  const filteredVideos = activeCategory === 'all' 
    ? typedVideos 
    : typedVideos.filter(v => v.category === activeCategory);

  const openVideo = (videoId: string) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  return (
    <PageTransition>
      <div className="container mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-600 mb-4">03</p>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
            VIDEO
          </h1>
          <p className="text-gray-500 mt-6 text-lg">
            주펄 유튜브 채널의 영상들
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-6 py-2 text-sm tracking-wider transition-all border ${
                activeCategory === category.value
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-gray-500 border-gray-700 hover:border-white hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => openVideo(video.id)}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-gray-900 mb-4">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.div
                      className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <span className="text-3xl ml-1">▶</span>
                    </motion.div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 text-xs tracking-wider ${
                      video.category === 'highlight' 
                        ? 'bg-white text-black' 
                        : video.category === 'fullstream'
                        ? 'bg-gray-800 text-white'
                        : 'bg-gray-600 text-white'
                    }`}>
                      {video.category === 'highlight' ? 'HIGHLIGHT' : 
                       video.category === 'fullstream' ? 'FULL' : 'OTHER'}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-lg font-medium text-white group-hover:text-gray-300 transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  {video.publishedAt}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <motion.div
            className="text-center py-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-600 text-xl">
              NO VIDEOS FOUND
            </p>
            <p className="text-gray-700 mt-2 text-sm">
              이 카테고리에 영상이 없습니다
            </p>
          </motion.div>
        )}

        {/* Channel Link */}
        <motion.div
          className="mt-20 pt-12 border-t border-white/10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="https://www.youtube.com/@joopearl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-gray-500 hover:text-white transition-colors group"
          >
            <span className="text-sm tracking-wider">VIEW CHANNEL</span>
            <span className="group-hover:translate-x-2 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </PageTransition>
  );
}
