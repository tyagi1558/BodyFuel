import { motion } from "framer-motion";
import { CTA_VARIANTS } from "../../utils/constants";

const CTAButton = ({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
  type = "button",
}) => {
  const baseClasses =
    "px-6 py-3 rounded-lg font-semibold text-base transition-all duration-300 transform inline-block text-center relative overflow-hidden";
  const variantClasses = CTA_VARIANTS[variant] || CTA_VARIANTS.primary;
  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  // Pulse glow effect for primary buttons
  const pulseGlow = variant === "primary" && (
    <motion.div
      className="absolute inset-0 bg-white rounded-lg opacity-0"
      animate={{
        opacity: [0, 0.3, 0],
        scale: [1, 1.2, 1.4],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {pulseGlow}
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {pulseGlow}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default CTAButton;
