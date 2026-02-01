import { useState } from "react";
import { motion } from "framer-motion";
import PageTransition from "../components/common/PageTransition";
import Modal from "../components/common/Modal";
import radioStories from "../data/radio-stories.json";
import { getYoutubeVideoId, getYoutubeThumbnail } from "../types";
import type { RadioStory } from "../types";

export default function RadioStories() {
  const [selectedStory, setSelectedStory] = useState<RadioStory | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // 카테고리 목록 추출
  const categories = [
    ...new Set(radioStories.map((s) => s.category).filter(Boolean)),
  ];

  // 필터링된 사연
  const filteredStories = selectedCategory
    ? radioStories.filter((s) => s.category === selectedCategory)
    : radioStories;

  return (
    <PageTransition>
      <div className="container mx-auto px-6 py-32">
        {/* 헤더 */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-600 mb-4">02</p>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
            RADIO
          </h1>
        </motion.div>

        {/* 카테고리 필터 */}
        {categories.length > 0 && (
          <motion.div
            className="flex gap-6 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button
              className={`text-sm tracking-widest transition-colors ${
                !selectedCategory
                  ? "text-white"
                  : "text-gray-600 hover:text-white"
              }`}
              onClick={() => setSelectedCategory(null)}
            >
              ALL
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className={`text-sm tracking-widest transition-colors ${
                  selectedCategory === category
                    ? "text-white"
                    : "text-gray-600 hover:text-white"
                }`}
                onClick={() => setSelectedCategory(category || null)}
              >
                {category?.toUpperCase()}
              </button>
            ))}
          </motion.div>
        )}

        {/* 사연 리스트 */}
        <div className="space-y-px bg-white/10">
          {filteredStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedStory(story as RadioStory)}
              className="group cursor-pointer"
            >
              <div className="flex items-center gap-8 py-8 px-6 bg-black hover:bg-gray-900 transition-colors">
                {/* 썸네일 */}
                <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden">
                  <img
                    src={
                      story.thumbnailUrl || getYoutubeThumbnail(story.youtubeUrl)
                    }
                    alt={story.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-2xl">▶</span>
                  </div>
                </div>

                {/* 정보 */}
                <div className="flex-1">
                  <h3 className="text-xl font-medium group-hover:text-white transition-colors">
                    {story.title}
                  </h3>
                  {story.category && (
                    <p className="text-xs text-gray-600 tracking-wider mt-2">
                      {story.category.toUpperCase()}
                    </p>
                  )}
                </div>

                {/* 화살표 */}
                <motion.span
                  className="text-2xl text-gray-600 group-hover:text-white transition-colors"
                  whileHover={{ x: 10 }}
                >
                  →
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 빈 상태 */}
        {filteredStories.length === 0 && (
          <motion.div
            className="text-center py-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-600 text-xl">
              NO STORIES YET
            </p>
          </motion.div>
        )}
      </div>

      {/* 유튜브 임베드 모달 */}
      <Modal
        isOpen={!!selectedStory}
        onClose={() => setSelectedStory(null)}
        title={selectedStory?.title}
      >
        {selectedStory && (
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${getYoutubeVideoId(
                selectedStory.youtubeUrl
              )}?autoplay=1`}
              title={selectedStory.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
