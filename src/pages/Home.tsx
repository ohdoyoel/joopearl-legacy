import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";
import TypingText from "../components/effects/TypingText";
import quotes from "../data/quotes.json";

const sections = [
  {
    path: "/gallery",
    title: "GALLERY",
    number: "01",
  },
  {
    path: "/radio",
    title: "RADIO",
    number: "02",
  },
  {
    path: "/video",
    title: "VIDEO",
    number: "03",
  },
  {
    path: "/works",
    title: "WORKS",
    number: "04",
  },
];

export default function Home() {
  const quoteTexts = quotes.map((q) => `"${q.text}"`);

  return (
    <PageTransition>
      {/* 히어로 섹션 */}
      <section className="relative h-[calc(100vh-5rem)] flex items-center overflow-hidden">
        {/* 배경 이미지 - 왼쪽에서 꽉 차게, 오른쪽으로 페이드 */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-[60%]"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <img
              src="/joopearl-hero.png"
              alt="Joo Ho-min"
              className="h-full w-full object-cover object-center grayscale contrast-125"
            />
          </motion.div>
          {/* 오른쪽으로 페이드 그라데이션 */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, transparent 0%, transparent 30%, black 60%)'
            }}
          />
        </div>

        {/* 우측: 타이틀 */}
        <div className="relative z-10 container mx-auto px-6">
          <div className="flex justify-end">
            <div className="text-right max-w-xl">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
                  JOOPEARL
                </h1>
              </motion.div>

              {/* 명언 타이핑 */}
              <motion.div
                className="mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                <p className="text-xs text-gray-600 mb-3 tracking-[0.3em]">QUOTE OF THE DAY</p>
                <TypingText
                  texts={quoteTexts}
                  className="text-xl md:text-2xl text-gray-400 font-light"
                  typingSpeed={80}
                  deletingSpeed={40}
                  pauseDuration={3000}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 섹션 네비게이션 */}
      <section className="py-32 border-t border-white/10">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-xs tracking-[0.3em] text-gray-600 mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            EXPLORE
          </motion.h2>

          <div className="space-y-0">
            {sections.map((section, index) => (
              <motion.div
                key={section.path}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={section.path}>
                  <motion.div
                    className="group flex items-center justify-between py-8 border-b border-white/10"
                    whileHover={{ x: 20 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center gap-8">
                      <span className="text-gray-600 text-sm">{section.number}</span>
                      <span className="text-5xl md:text-7xl font-bold tracking-tight group-hover:text-white transition-colors">
                        {section.title}
                      </span>
                    </div>
                    <motion.span
                      className="text-4xl text-gray-600 group-hover:text-white transition-colors"
                      whileHover={{ x: 10 }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
