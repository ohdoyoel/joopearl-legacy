import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import ParticleBackground from "../effects/ParticleBackground";
import CursorGlow from "../effects/CursorGlow";
import ScrollProgress from "../effects/ScrollProgress";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col noise-overlay">
      {/* 배경 효과 */}
      <ParticleBackground />
      <CursorGlow />
      <ScrollProgress />

      {/* 헤더 */}
      <Header />

      {/* 메인 콘텐츠 */}
      <motion.main
        className="flex-1 pt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Outlet />
      </motion.main>

      {/* 푸터 */}
      <Footer />
    </div>
  );
}
