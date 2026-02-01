import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover3D?: boolean;
}

export default function Card({
  children,
  className = "",
  onClick,
  hover3D = true,
}: CardProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-xl bg-dark-900/50 border border-dark-700/50 backdrop-blur-sm ${className}`}
      whileHover={
        hover3D
          ? {
              scale: 1.02,
              rotateY: 5,
              rotateX: -5,
              boxShadow: "0 25px 50px -12px rgba(240, 90, 69, 0.25)",
            }
          : { scale: 1.02 }
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
    >
      {/* 글로우 효과 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {children}
    </motion.div>
  );
}
