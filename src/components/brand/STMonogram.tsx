import { motion } from 'framer-motion';

interface STMonogramProps {
  size?: number;
  className?: string;
  animateDraw?: boolean;
}

export function STMonogram({ size = 36, className = '', animateDraw = false }: STMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="2"
        fill="#080808"
        stroke="#292929"
        strokeWidth="1.25"
      />
      {/* Geometric S */}
      <motion.path
        d="M19.5 12H11.5C10.1193 12 9 13.1193 9 14.5V17.5C9 18.8807 10.1193 20 11.5 20H17.5C18.8807 20 20 21.1193 20 22.5V25.5C20 26.8807 18.8807 28 17.5 28H9.5"
        stroke="#F5F5F5"
        strokeWidth="2"
        strokeLinecap="square"
        strokeDasharray={animateDraw ? 64 : undefined}
        initial={animateDraw ? { strokeDashoffset: 64, opacity: 0 } : false}
        animate={animateDraw ? { strokeDashoffset: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Cantilevered T */}
      <motion.path
        d="M21 12H31M26 12V28"
        stroke="#B2AED8"
        strokeWidth="2"
        strokeLinecap="square"
        strokeDasharray={animateDraw ? 32 : undefined}
        initial={animateDraw ? { strokeDashoffset: 32, opacity: 0 } : false}
        animate={animateDraw ? { strokeDashoffset: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
