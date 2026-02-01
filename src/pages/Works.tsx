import { motion } from "framer-motion";
import PageTransition from "../components/common/PageTransition";
import works from "../data/works.json";
import type { Work } from "../types";

export default function Works() {
  const typedWorks = works as Work[];
  
  // 연도별로 그룹화
  const groupedByDecade = typedWorks.reduce((acc, work) => {
    const decade = Math.floor(work.year / 10) * 10;
    if (!acc[decade]) {
      acc[decade] = [];
    }
    acc[decade].push(work);
    return acc;
  }, {} as Record<number, Work[]>);

  const decades = Object.keys(groupedByDecade)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <PageTransition>
      <div className="container mx-auto px-6 py-32">
        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-600 mb-4">04</p>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
            WORKS
          </h1>
          <p className="text-gray-500 mt-6 text-lg">
            주호민 작가의 작품 목록
          </p>
        </motion.div>

        {/* Works by Decade */}
        <div className="space-y-20">
          {decades.map((decade, decadeIndex) => (
            <motion.div
              key={decade}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: decadeIndex * 0.1 }}
            >
              {/* Decade Header */}
              <div className="flex items-center gap-6 mb-10">
                <h2 className="text-5xl md:text-6xl font-bold text-gray-700">
                  {decade}s
                </h2>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Works Grid */}
              <div className="grid gap-px bg-white/10">
                {groupedByDecade[decade].map((work, index) => (
                  <motion.div
                    key={work.id}
                    className="bg-black p-8 md:p-10 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      {/* Left: Title & Year */}
                      <div className="flex-1">
                        <div className="flex items-baseline gap-4 mb-3">
                          <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-gray-300 transition-colors">
                            {work.title}
                          </h3>
                          <span className="text-gray-600 text-sm">
                            {work.year}{work.endYear ? `–${work.endYear}` : ''}
                          </span>
                        </div>
                        {work.description && (
                          <p className="text-gray-500 leading-relaxed max-w-2xl">
                            {work.description}
                          </p>
                        )}
                      </div>

                      {/* Right: Platform & Link */}
                      <div className="flex items-center gap-6">
                        {work.platform && (
                          <span className="text-xs tracking-wider text-gray-600 uppercase">
                            {work.platform}
                          </span>
                        )}
                        {work.link && (
                          <a
                            href={work.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-white transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="text-sm tracking-wider group-hover:underline">
                              VIEW →
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="mt-32 pt-12 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-5xl md:text-6xl font-bold">{typedWorks.length}</p>
              <p className="text-gray-600 text-sm mt-2 tracking-wider">TOTAL WORKS</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold">
                {new Date().getFullYear() - 2002}+
              </p>
              <p className="text-gray-600 text-sm mt-2 tracking-wider">YEARS ACTIVE</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold">2</p>
              <p className="text-gray-600 text-sm mt-2 tracking-wider">FILMS ADAPTED</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold">20M+</p>
              <p className="text-gray-600 text-sm mt-2 tracking-wider">BOX OFFICE</p>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
