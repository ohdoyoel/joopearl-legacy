import { motion } from "framer-motion";
import links from "../../data/links.json";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container mx-auto px-6 py-16">
        {/* 상단: 로고 & 링크들 */}
        <div className="flex flex-col gap-12">
          {/* 로고 */}
          <motion.div
            className="text-3xl font-bold tracking-tighter"
            whileHover={{ scale: 1.02 }}
          >
            JOOPEARL ARCHIVE
          </motion.div>

          {/* 링크 그리드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-gray-500 hover:text-white transition-colors"
              >
                <span className="text-sm tracking-wider">{link.platform}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
            ))}
          </div>

          {/* 구분선 */}
          <div className="h-px bg-white/10" />

          {/* 하단: 저작권 */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-700 text-xs tracking-wider">
              이 페이지는 팬이 만든 비공식 아카이브입니다
            </div>
            <div className="text-gray-600 text-xs tracking-wider">
              © {new Date().getFullYear()} JOOPEARL ARCHIVE
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
